from xml.sax.saxutils import escape
import textwrap
from pathlib import Path
out=Path('design');out.mkdir(exist_ok=True)
def screen(name,title,kicker,paragraph,items,mobile=False):
 w=390 if mobile else 1440; margin=24 if mobile else 80; width=w-2*margin
 parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="1100" viewBox="0 0 {w} 1100"><rect width="{w}" height="1100" fill="#f5f2e9"/>']
 def text(x,y,t,size=16,serif=False,color='#26332e'):
  parts.append(f'<text x="{x}" y="{y}" fill="{color}" font-family="{ "Libre Baskerville" if serif else "Public Sans"}" font-size="{size}">{escape(t)}</text>')
 def lines(t,y,size=18,serif=False):
  for l in textwrap.wrap(t,max(25,int(width/(size*.57)))):
   text(margin,y,l,size,serif);y+=size*1.7
  return y
 text(margin,56,'SEOUL',28,True);text(margin,81,'ONE CITY, THREE LIVES',10)
 parts.append(f'<path d="M{margin} 105H{w-margin}" stroke="#26332e"/>')
 if not mobile:text(w-560,65,'The lives       Compare       Sources & approach       A personal lens',14)
 text(margin,158,kicker.upper(),12,color='#606960');y=lines(title,220,30 if mobile else 56,True)+25
 y=lines(paragraph,y,17 if mobile else 20,True)+30
 for label,detail in items:
  parts.append(f'<rect x="{margin}" y="{y}" width="{width}" height="{110 if mobile else 90}" fill="#eeeee4" stroke="#c9cbbf"/>')
  text(margin+18,y+30,label,16,True)
  for j,l in enumerate(textwrap.wrap(detail,38 if mobile else 110)):text(margin+18,y+57+j*22,l,14,color='#606960')
  y+=125 if mobile else 110
 parts.append('</svg>');(out/(name+'.svg')).write_text(''.join(parts))
screen('01-introduction','One city. Three lives.','An interactive city journal','A room closer to class. An evening shift. A shop that needs its neighbors. Follow six months of choices about money, time, and a changing city.',[('Choose a life','Three residents · Six chapters · 8–12 minutes per life'),('Before you begin','You can change a route, take another shift, or spend the reserve. You cannot choose where each life starts.')])
screen('02-characters','Whose route will you follow?','Three starting points','No one represents an entire neighborhood or profession. Choose a position to inhabit for a while.',[('Kim Min-jun · Student & part-time worker','Gwanak → Sinchon · Opening cash ₩2.20m · One-way commute 55 min'),('Park Sun-hee · Shop owner','Dongdaemun → Euljiro · Opening personal cash ₩4.00m · Separate shop account'),('Lee Ji-hoon · Product operations','Gangnam → Teheran-ro · Opening cash ₩12.00m · One-way commute 20 min')])
choices=[('Renew the current lease','Monthly costs +₩50,000. Keep the route you know.'),('Move farther out','Move ₩350,000; monthly costs −₩100,000; commute +20 min.'),('Move nearer Sinchon','Move ₩500,000; monthly costs +₩150,000; commute −25 min.')]
screen('03-chapter','The room closer to campus','Month 1 · Gwanak','Family support and café wages cover an ordinary month with little left over. Moving requires cash before any shorter journey begins. All three addresses fit on the same screen; each would give his week a different shape.',choices)
screen('04-consequence','Move farther out','Month 1 · An address','The cheaper room leaves more money at the end of the month. The journey now starts earlier.',[('Available personal cash · ₩1,900,000','The next month begins from here.'),('Continue to month 2','Recurring changes begin in the next month.')])
screen('05-comparison','What could each person absorb?','Put the routes side by side','Compare resources and commitments, rather than a winning score.',[('Opening cash','Min-jun ₩2.20m     Sun-hee ₩4.00m     Ji-hoon ₩12.00m'),('Place matters beyond its price','The shop depends on nearby skills and referrals. The student trades rent against travel.'),('Authored example paths','Unplayed lives use option B throughout. They are examples, not typical outcomes.')])
screen('06-mobile-chapter','The room closer to campus','Month 1 · Gwanak','Family support and café wages cover an ordinary month with little left over. Moving requires cash before any shorter journey begins.',choices,True)
