#!/usr/bin/env python3
"""Writes llms.txt from the table in index.html. Run it after every change to the table."""
import html
import re

page = open('index.html', encoding='utf-8').read()


def text(part):
    part = part.replace('<span class="lead">Leads</span>', '(Leads) ')
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', part))).strip()


def find(pattern, where):
    return re.search(pattern, where, re.S)[1]


SERVERS = {'five': ('5x1', 'https://www.5x1.com'),
           'openjibo': ('OpenJibo', 'https://openjibo.com'),
           'phoenix': ('Phoenix', 'https://jibo.io')}
READMES = [('5x1', 'Jibo-Revival-Group/' + r) for r in ('BEam', 'BEnch', 'BEefy', 'BEaker', 'BEetle')] + [
    ('OpenJibo', 'transcendentsoftware-jd/JiboExperiments'), ('Phoenix', 'Paskooter/phoenix')]
rows = re.findall(r'<tr><th scope="row">.*?</tr>', page, re.S)
assert rows and all(row.count('<td class="server ') == len(SERVERS) for row in rows)
out = ['# Jibo server guide', '',
       '> Compares the community servers that bring Jibo, the social robot, back online: 5x1, OpenJibo and Phoenix. '
       'Same facts as the table at https://servers.jiborevival.com', '',
       text(find(r'<p class="method">(.*?)</p>', page)).replace('Commit dates load live from GitHub.', 'Commit dates here are from the day this file was made; the web page loads them live.')]
out += ['', '## Reading READMEs on GitHub', '',
        'Fetch the raw file from raw.githubusercontent.com instead of the github.com page. Your provider may have an old cached copy of the github.com page, so its README can be out of date.', '',
        'Pattern: https://raw.githubusercontent.com/OWNER/REPO/HEAD/README.md (HEAD means the default branch)', '']
out += [f'- [{name}: {repo.split("/")[1]}](https://raw.githubusercontent.com/{repo}/HEAD/README.md)' for name, repo in READMES]
for key, (name, link) in SERVERS.items():
    out += ['', f'## {name}', '', f'Website: {link}', '']
    for row in rows:
        label, hint = text(find(r'row-label">(.*?)</span>', row)), text(find(r'row-hint">(.*?)</span>', row))
        out.append(f'- {label} ({hint}): ' + text(find(rf'<td class="server {key}">(.*?)</td>', row)))
out += ['', '## More', '',
        '- [Comparison table](https://servers.jiborevival.com/)', '- [Quiz: which server fits you](https://servers.jiborevival.com/quiz.html)',
        '- [Setup guides](https://jibo.guide)', '- [Jibo wiki](https://wiki.jiborevival.com)', '']
open('llms.txt', 'w', encoding='utf-8').write('\n'.join(out))
