# coding: utf-8

import json, pathlib, hashlib
root=pathlib.Path('.')
def save(p,d):
 (root/p).write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
# Original demonstration content; no copied taxonomy.
rows=[
('rational','有理数','Rational numbers',7,'number_algebra',120,90,'用正数、负数和零表示数量，进行有理数运算。','计算 −3 + 5。','2','负数绝对值越大，数值反而越小。'),
('powers','乘方','Powers',7,'number_algebra',265,105,'理解相同因数连乘与乘方的运算顺序。','计算 (−2)³。','−8','(−2)² 与 −2² 的值不同。'),
('expression','代数式','Algebraic expressions',7,'number_algebra',115,180,'用字母和运算符号表达数量关系。','当 a=3 时，2a+1 等于多少？','7','2a 表示 2 与 a 相乘。'),
('polynomial','整式','Polynomials',7,'number_algebra',255,230,'识别单项式、多项式并合并同类项。','化简 3x+2x−1。','5x−1','x² 与 x 不是同类项。'),
('equation','方程','Equations',7,'number_algebra',70,280,'用含未知数的等式表示相等关系。','x+2=5 的解是多少？','x=3','方程的解必须使等式成立。'),
('linear-equation','一元一次方程','Linear equations',7,'number_algebra',140,370,'利用等式性质求解只含一个未知数的一次方程。','解方程 2x+3=9。','x=3','移项变号来自等式两边同时加减。'),
('system','二元一次方程组','Linear systems',7,'number_algebra',55,475,'用代入或加减消元求两个未知数的共同解。','x+y=5，x−y=1，求 x、y。','x=3，y=2','方程组的解必须同时满足两个方程。'),
('inequality','一元一次不等式','Linear inequalities',7,'number_algebra',190,485,'理解不等关系并在数轴上表示解集。','解 −2x>4。','x<−2','乘除负数时不等号方向改变。'),
('multiplication','整式乘法','Polynomial multiplication',8,'number_algebra',315,345,'用分配律与乘法公式展开整式乘积。','展开 (x+2)(x+3)。','x²+5x+6','(a+b)² 不等于 a²+b²。'),
('factorization','因式分解','Factorization',8,'number_algebra',300,450,'把一个多项式写成几个整式的乘积。','分解因式 x²−5x+6。','(x−2)(x−3)','因式分解的结果必须是乘积形式。'),
('fractions','分式','Rational expressions',8,'number_algebra',285,555,'理解分母含字母的式子及其取值限制。','分式 1/(x−2) 在什么条件下有意义？','x≠2','约分不能忽略原式分母非零的条件。'),
('real','实数','Real numbers',8,'number_algebra',405,195,'用平方根和无理数扩展数的范围。','√9 等于多少？','3','√9 是算术平方根；9 的平方根是 ±3。'),
('radicals','二次根式','Quadratic radicals',8,'number_algebra',405,300,'化简和运算形如 √a 的二次根式。','化简 √12。','2√3','√(a+b) 一般不等于 √a+√b。'),
('coordinates','平面直角坐标系','Coordinates',7,'number_algebra',460,405,'用有序数对确定平面中的点。','点 (−2,3) 位于第几象限？','第二象限','横坐标与纵坐标不能交换。'),
('function','函数概念','Functions',8,'number_algebra',440,510,'理解一个自变量值对应唯一函数值的变化关系。','y=2x+1 中 x=2 时 y 是多少？','5','一个 x 不能同时对应两个不同的 y。'),
('function-graph','函数图像','Function graphs',8,'number_algebra',540,595,'用坐标平面上的点呈现变量之间的对应关系。','点 (2,5) 在 y=2x+1 的图像上吗？','在，因为 5=2×2+1。','图像上的点都要满足函数关系式。'),
('linear-function','一次函数','Linear functions',8,'number_algebra',415,670,'理解 y=kx+b（k≠0）的图像、斜率和截距。','y=−2x+3 随 x 增大如何变化？','y 随 x 增大而减小。','k 的正负决定增减趋势，不是 b。'),
('quadratic-equation','一元二次方程','Quadratic equations',9,'number_algebra',220,650,'用适当方法求解 ax²+bx+c=0（a≠0）。','解 x²−5x+6=0。','x=2 或 x=3','除以含未知数的式子可能丢失零值解。'),
('inverse-function','反比例函数','Inverse functions',9,'number_algebra',540,745,'理解 y=k/x（k≠0）中乘积不变的关系。','y=6/x 中 x=3 时 y 是多少？','2','自变量 x 不能取零。'),
('quadratic-function','二次函数','Quadratic functions',9,'number_algebra',345,790,'理解 y=ax²+bx+c（a≠0）的图像、顶点与变化规律。','y=(x−2)²−1 的顶点坐标是什么？','(2,−1)','a 决定开口方向；顶点横坐标不是简单的 b。'),
('angles','相交线与平行线','Lines and angles',7,'geometry',705,110,'根据角的关系判定或应用两直线平行。','两条平行线被截，同位角有什么关系？','相等','同位角相等需要平行条件。'),
('triangle','三角形','Triangles',7,'geometry',690,255,'理解三角形的边、角及其基本关系。','三角形两角为 50° 和 60°，第三角是多少？','70°','三条线段成三角形须满足两边和大于第三边。'),
('congruence','全等三角形','Congruent triangles',8,'geometry',630,385,'利用全等判定建立对应边和角的相等关系。','三个对应角相等能判定全等吗？','不能，只能判定相似。','AAA 不是全等判定条件。'),
('pythagoras','勾股定理','Pythagorean theorem',8,'geometry',760,435,'在直角三角形中连接三边的平方关系。','直角边为 3、4，斜边是多少？','5','a²+b²=c² 中 c 必须是斜边。'),
('parallelogram','平行四边形','Parallelograms',8,'geometry',665,530,'通过平行和全等关系理解平行四边形性质。','平行四边形对角线有什么关系？','互相平分','平行四边形对角线不一定相等。'),
('similarity','相似三角形','Similar triangles',9,'geometry',720,660,'利用对应角相等与对应边成比例解决问题。','相似比为 2，面积比是多少？','4','面积比是相似比的平方。'),
('circle','圆','Circles',9,'geometry',650,775,'理解圆的基本元素以及圆周角与圆心角的关系。','同弧所对圆心角为 80°，圆周角是多少？','40°','圆周角定理需要对应同弧条件。'),
('trigonometry','锐角三角函数','Trigonometric ratios',9,'geometry',805,820,'用直角三角形边长比刻画锐角。','对边为 3、斜边为 5，sin A 等于多少？','3/5','正弦的分母是斜边，不是邻边。'),
('data','数据收集','Data collection',7,'statistics',925,165,'围绕问题收集数据，区分总体与样本。','只问篮球队成员最喜欢什么运动能代表全校吗？','不能，样本有明显偏差。','样本数量大不保证有代表性。'),
('mean','平均数','Mean',8,'statistics',875,345,'用总和除以个数描述数据的集中趋势。','2、3、7 的平均数是多少？','4','平均数容易受极端值影响。'),
('median','中位数','Median',8,'statistics',1000,395,'按序排列数据并找到中间位置。','1、9、3 的中位数是多少？','3','找中位数前必须先排序。'),
('distribution','数据分布','Data distributions',8,'statistics',925,550,'结合图表描述数据的集中、离散与分布形态。','两组数据平均数相同，波动一定相同吗？','不一定，还要比较离散程度。','平均数相同不意味着分布相同。'),
('probability','概率','Probability',9,'statistics',945,730,'在等可能的有限结果中用比例计算概率。','掷一枚均匀骰子，出现偶数的概率是多少？','1/2','只有等可能结果才能直接用数量比计算。'),
('modeling','方程建模','Equation modeling',8,'practice',1100,485,'从实际问题中找出等量关系并建立方程。','每本书 x 元，3 本共 24 元，列方程。','3x=24','计算结果还要回到情境检查。'),
('optimization','最值问题','Optimization',9,'practice',1080,865,'借助二次函数分析实际情境中的最大值或最小值。','y=−(x−3)²+9 的最大值是多少？','9，在 x=3 时取得。','实际问题的定义域可能限制顶点的使用。'),
('survey','统计调查','Statistical inquiry',9,'practice',1120,655,'设计抽样、整理数据并解释调查结论。','调查年级阅读量时怎样避免只问身边朋友？','可按班级分层后随机抽样。','相关关系不自动表示因果关系。')]
topics=[]
for id,zh,en,g,d,x,y,desc,q,a,mis in rows:
 topics.append(dict(id=id,name_zh=zh,name_en=en,grade=g,semester=1,domain=d,cluster=('functions' if 'function' in id else d),description=desc,learning_objectives=[desc],mastery_evidence=[f'能独立回答：{q}',f'能说明理由，并识别这一误区：{mis}'],common_misconceptions=[mis],assessment_prompts=[{'question':q,'answer':a}],difficulty=min(3,g-6),curriculum_refs=['cn-math-2022-domain-'+d],source_refs=['original-demo-2026'],review_status='demo-draft',reviewed_by=[],version='0.1.0',updated_at='2026-10-12',x=x,y=y,importance=2 if id in ['factorization','quadratic-function','function','linear-function','quadratic-equation','triangle','pythagoras','probability','data','expression','rational','similarity'] else 1))
save('data/topics.json',topics)
edges=[]
def edge(s,t,reason,typ='hard_prerequisite',candidate=False):
 edges.append(dict(id=f'{s}--{t}',source=s,target=t,relation_type=typ,reason=reason,evidence_basis='inferred_candidate' if candidate else 'expert_judgement',confidence='candidate' if candidate else 'medium',review_status='candidate' if candidate else 'demo-draft',reviewed_by=[],source_refs=['original-demo-2026'],version='0.1.0'))
for s,t,r in [
('rational','powers','乘方以有理数乘法及符号运算为基础。'),('rational','expression','代入求值需要有理数运算。'),('expression','polynomial','整式是代数式中的一类，需要识别字母与项。'),('expression','equation','方程使用代数式表示相等的数量关系。'),('equation','linear-equation','解一元一次方程需要先理解方程与解的含义。'),('linear-equation','system','消元把二元问题转化为一元一次方程。'),('linear-equation','inequality','等式变形为不等式变形提供参照，但负数乘除需改变方向。'),('polynomial','multiplication','整式相乘需要识别项并合并同类项。'),('powers','multiplication','单项式相乘需要同底数幂的运算。'),('multiplication','factorization','因式分解是整式乘法的逆向过程。'),('factorization','fractions','分式约分与通分经常需要先将多项式分解。'),('rational','real','实数扩展了有理数的取值范围。'),('real','radicals','二次根式运算需要理解算术平方根。'),('rational','coordinates','坐标使用正负数表示方向和距离。'),('expression','function','函数关系式用代数式表达变量之间的对应。'),('coordinates','function-graph','画函数图像需要根据有序数对描点。'),('function','function-graph','图像由满足函数对应关系的点组成。'),('function','linear-function','一次函数是函数的一种特定形式。'),('function-graph','linear-function','研究一次函数性质需要将关系式与直线图像对应。'),('polynomial','quadratic-equation','识别和整理二次方程需要整式运算。'),('function','inverse-function','反比例函数建立在函数对应关系的理解之上。'),('fractions','inverse-function','理解 k/x 的意义与 x≠0 的定义域限制需要分式知识。'),('function','quadratic-function','二次函数是自变量与函数值之间的一种对应关系。'),('function-graph','quadratic-function','描绘抛物线和识别顶点需要理解函数图像。'),('quadratic-equation','quadratic-function','研究二次函数与 x 轴的交点需要解对应的一元二次方程。'),('angles','triangle','研究三角形角的关系需要理解角与平行线。'),('triangle','congruence','全等判定依赖三角形的边角及对应关系。'),('triangle','pythagoras','勾股定理需要识别直角三角形与斜边。'),('radicals','pythagoras','由边长平方求边长需要算术平方根。'),('congruence','parallelogram','用对角线构造全等三角形可证明平行四边形性质。'),('triangle','similarity','相似三角形需要正确识别对应边与对应角。'),('angles','circle','圆周角和圆心角的研究需要角的基本概念。'),('similarity','trigonometry','相似保证同一锐角的直角三角形边长比不变。'),('data','mean','平均数需要明确数据及观测个数。'),('data','median','中位数来自收集的数据并要求排序。'),('mean','distribution','比较数据分布需理解集中趋势的指标。'),('median','distribution','中位数帮助描述偏斜或有极端值的数据分布。'),('rational','probability','概率的数量表示需要分数与比例运算。'),('data','survey','调查设计首先需要理解总体、样本和数据收集。'),('distribution','survey','解释调查结果需要综合分析数据分布。')]:edge(s,t,r)
edge('factorization','quadratic-equation','部分一元二次方程需要将二次式因式分解，并利用零乘积性质求解。其他方法也可解方程，因此这里标为支持关系。','supporting')
edge('linear-function','quadratic-function','一次函数的图像经验有助于比较增减趋势与截距，但直线性质不能直接套用于抛物线。','supporting')
edge('radicals','quadratic-equation','使用求根公式时需要进行二次根式运算。','supporting')
edge('linear-equation','modeling','可把实际情境的等量关系写成一元一次方程求解。','application')
edge('quadratic-function','optimization','用抛物线顶点分析情境中的最值，同时检查定义域。','application')
edge('pythagoras','circle','直角三角形可辅助研究弦长与圆心距。','supporting')
edge('probability','survey','概率观念可能帮助理解随机抽样；具体依赖强度需要教师评议。','supporting',True)
save('data/dependencies.json',edges)
clusters=[dict(id=d,name_zh=z,name_en=e,color=c) for d,z,e,c in [('number_algebra','数与代数','NUMBER & ALGEBRA','#b76d36'),('geometry','图形与几何','GEOMETRY','#527d94'),('statistics','统计与概率','STATISTICS & PROBABILITY','#65846c'),('practice','综合与实践','INTEGRATED PRACTICE','#887397')]]
save('data/clusters.json',clusters)
save('data/curriculum-alignment.json',[dict(id='cn-math-2022-domain-'+c['id'],label='义务教育数学课程标准（2022年版）· '+c['name_zh'],status='candidate',note='领域级参考，尚未逐条对齐课标；年级与学期为演示安排，不代表统一教材进度。') for c in clusters])
save('data/misconceptions.json',[{'topic_id':t['id'],'items':t['common_misconceptions']} for t in topics])
save('data/assessment-prompts.json',[{'topic_id':t['id'],'items':t['assessment_prompts']} for t in topics])
status={'type':'string','enum':['demo-draft','candidate','researcher-reviewed','teacher-reviewed','verified']}
strings={'type':'array','items':{'type':'string'}}
props={k:{'type':'string','minLength':1} for k in ['id','name_zh','name_en','cluster','description','version','updated_at']}
props.update({k:strings for k in ['learning_objectives','mastery_evidence','common_misconceptions','curriculum_refs','source_refs','reviewed_by']})
props.update(grade={'enum':[7,8,9]},semester={'enum':[1,2]},domain={'enum':[c['id'] for c in clusters]},difficulty={'type':'integer','minimum':1,'maximum':3},review_status=status,assessment_prompts={'type':'array','minItems':1,'items':{'type':'object','required':['question','answer'],'properties':{'question':{'type':'string'},'answer':{'type':'string'}},'additionalProperties':False}},x={'type':'number'},y={'type':'number'},importance={'type':'integer'})
save('schema/topic.schema.json',{'$schema':'http://json-schema.org/draft-07/schema#','title':'Math topic','type':'object','required':list(props),'properties':props,'additionalProperties':False})
p={k:{'type':'string','minLength':1} for k in ['id','source','target','reason','version']}
p.update(relation_type={'enum':['hard_prerequisite','supporting','application']},evidence_basis={'enum':['curriculum','textbook_structure','expert_judgement','research','inferred_candidate']},confidence={'enum':['high','medium','candidate']},review_status=status,reviewed_by=strings,source_refs=strings)
save('schema/dependency.schema.json',{'$schema':'http://json-schema.org/draft-07/schema#','title':'Dependency','type':'object','required':list(p),'properties':p,'additionalProperties':False})
save('data/manifest.json',{'version':'0.1.0','updated_at':'2026-10-12','topics':len(topics),'dependencies':len(edges),'review_status':'unreviewed demonstration','files':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in pathlib.Path('data').glob('*.json') if p.name!='manifest.json'}})
print(len(topics),'topics;',len(edges),'edges')
