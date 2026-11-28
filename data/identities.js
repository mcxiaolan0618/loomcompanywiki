const IDENTITIES_INDEX = [

//加拉哈德  

    {
        id: 'LCR员工-加拉哈德',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×2.0]' },
            pierce: { physics: '突刺', resistance: '[×1.0]' },
            blunt:  { physics: '打击', resistance: '[×0.5]' }
        },
        skillTop:    { physics: '打击', sin: '色欲' },
        skillMiddle: { physics: '打击', sin: '怠惰' },
        skillBottom: { physics: '打击', sin: '忧郁' },
        combatPassive:  { sin: '忧郁', way: '持有', need: '4' },
        supportPassive: { sin: '忧郁', way: '持有', need: '3' }
    },

//萨尔温

    {
        id: 'LCR员工-萨尔温',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '0.5' },
            pierce: { physics: '突刺', resistance: '1.0' },
            blunt:  { physics: '打击', resistance: '2.0' }
        },
        skillTop:    { physics: '斩击', sin: '忧郁' },
        skillMiddle: { physics: '斩击', sin: '嫉妒' },
        skillBottom: { physics: '斩击', sin: '暴食' },
        combatPassive:  { sin: '暴食', way: '共鸣', need: '2' },
        supportPassive: { sin: '暴食', way: '持有', need: '5' }
    },

//阿里

    {
        id: 'LCR员工-阿里',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×2.0]' },
            pierce: { physics: '突刺', resistance: '[×1.0]' },
            blunt:  { physics: '打击', resistance: '[×0.5]' }
        },
        skillTop:    { physics: '斩击', sin: '忧郁' },
        skillMiddle: { physics: '斩击', sin: '怠惰' },
        skillBottom: { physics: '斩击', sin: '傲慢' },
        combatPassive:  { sin: '怠惰', way: '持有', need: '3' },
        supportPassive: { sin: '怠惰', way: '持有', need: '6' }
    },
    {
        id: 'W公司2级清扫人员-阿里',
        rarity: 2,
        extract: '常驻',
        keywords: ['W公司'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×0.5]' },
            pierce: { physics: '突刺', resistance: '[×2.0]' },
            blunt:  { physics: '打击', resistance: '[×1.0]' }
        },
        skillTop:    { physics: '斩击', sin: '嫉妒' },
        skillMiddle: { physics: '斩击', sin: '色欲' },
        skillBottom: { physics: '斩击', sin: '暴食' },
        combatPassive:  { sin: '嫉妒', way: '持有', need: '5' },
        supportPassive: { sin: '嫉妒', way: '共鸣', need: '4' }
    },

//圣华

    {
        id: 'LCR员工-圣华',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×1.0]' },
            pierce: { physics: '突刺', resistance: '[×0.5]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '突刺', sin: '怠惰' },
        skillMiddle: { physics: '突刺', sin: '忧郁' },
        skillBottom: { physics: '突刺', sin: '暴食' },
        combatPassive:  { sin: '怠惰', way: '持有', need: '3' },
        supportPassive: { sin: '怠惰', way: '持有', need: '3' }
    },

//于连

    {
        id: 'LCR员工-于连',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×1.0]' },
            pierce: { physics: '突刺', resistance: '[×0.5]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '突刺', sin: '傲慢' },
        skillMiddle: { physics: '突刺', sin: '嫉妒' },
        skillBottom: { physics: '突刺', sin: '色欲' },
        combatPassive:  { sin: '色欲', way: '共鸣', need: '2' },
        supportPassive: { sin: '色欲', way: '持有', need: '5' }
    },

//墨严卿

    {
        id: 'LCR员工-墨严卿',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×0.5]' },
            pierce: { physics: '突刺', resistance: '[×1.0]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '打击', sin: '色欲' },
        skillMiddle: { physics: '打击', sin: '暴食' },
        skillBottom: { physics: '打击', sin: '暴怒' },
        combatPassive:  { sin: '色欲', way: '共鸣', need: '2' },
        supportPassive: { sin: '色欲', way: '持有', need: '3' }
    },

//爱德蒙
    
    {
        id: 'LCR员工-爱德蒙',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×1.0]' },
            pierce: { physics: '突刺', resistance: '[×0.5]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '突刺', sin: '暴怒' },
        skillMiddle: { physics: '突刺', sin: '暴食' },
        skillBottom: { physics: '突刺', sin: '嫉妒' },
        combatPassive:  { sin: '暴食', way: '持有', need: '3' },
        supportPassive: { sin: '暴食', way: '持有', need: '6' }
    },

//特芮丝

    {
        id: 'LCR员工-特芮丝',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×0.5]' },
            pierce: { physics: '突刺', resistance: '[×1.0]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '斩击', sin: '暴食' },
        skillMiddle: { physics: '斩击', sin: '嫉妒' },
        skillBottom: { physics: '斩击', sin: '傲慢' },
        combatPassive:  { sin: '嫉妒', way: '持有', need: '5' },
        supportPassive: { sin: '嫉妒', way: '持有', need: '5' }
    },



//伍符    
    
    {
        id: 'LCR员工-伍符',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×2.0]' },
            pierce: { physics: '突刺', resistance: '[×0.5]' },
            blunt:  { physics: '打击', resistance: '[×1.0]' }
        },
        skillTop:    { physics: '打击', sin: '怠惰' },
        skillMiddle: { physics: '打击', sin: '暴怒' },
        skillBottom: { physics: '打击', sin: '色欲' },
        combatPassive:  { sin: '色欲', way: '持有', need: '4' },
        supportPassive: { sin: '色欲', way: '持有', need: '5' }
    },
    {
        id: '六协会南部5科-伍符',
        rarity: 2,
        extract: '常驻',
        keywords: ['六协会', '收尾人'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×2.0]' },
            pierce: { physics: '突刺', resistance: '[×0.5]' },
            blunt:  { physics: '打击', resistance: '[×1.0]' }
        },
        skillTop:    { physics: '打击', sin: '怠惰' },
        skillMiddle: { physics: '打击', sin: '暴怒' },
        skillBottom: { physics: '突刺', sin: '色欲' },
        combatPassive:  { sin: '暴怒', way: '持有', need: '5' },
        supportPassive: { sin: '暴怒', way: '持有', need: '4' }
    },

//帕菲    

    {
        id: 'LCR员工-帕菲',
        rarity: 1,
        extract: '常驻',
        keywords: ['织机公司', 'LCR'],
        resist: {
            slash:  { physics: '斩击', resistance: '[×0.5]' },
            pierce: { physics: '突刺', resistance: '[×1.0]' },
            blunt:  { physics: '打击', resistance: '[×2.0]' }
        },
        skillTop:    { physics: '突刺', sin: '忧郁' },
        skillMiddle: { physics: '突刺', sin: '傲慢' },
        skillBottom: { physics: '突刺', sin: '色欲' },
        combatPassive:  { sin: '傲慢', way: '共鸣', need: '3' },
        supportPassive: { sin: '傲慢', way: '共鸣', need: '3' }
    },
    
    
    
];