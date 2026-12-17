// Textbook lesson index. Vocabulary and existing word IDs remain in data.js.
// first/last are inclusive ID boundaries in textbook order; null means no source entries.
const LESSON_DATA = {
  "1": [
    {
      "number": 1,
      "title": "Intro vocabulary",
      "first": "l1-1",
      "last": "l1-18"
    }
  ],
  "2": [
    {
      "number": 1,
      "title": "爱好",
      "first": "l2-1",
      "last": "l2-18"
    },
    {
      "number": 2,
      "title": "问路",
      "first": "l2-19",
      "last": "l2-35"
    },
    {
      "number": 3,
      "title": "打电话",
      "first": "l2-36",
      "last": "l2-47"
    },
    {
      "number": 4,
      "title": "年龄",
      "first": "l2-48",
      "last": "l2-69"
    },
    {
      "number": 5,
      "title": "天气",
      "first": "l2-70",
      "last": "l2-90"
    },
    {
      "number": 6,
      "title": "交通工具",
      "first": "l2-91",
      "last": "l2-108"
    },
    {
      "number": 7,
      "title": "水果",
      "first": "l2-109",
      "last": "l2-123",
      "status": "partial"
    },
    {
      "number": 8,
      "title": "在医院",
      "first": null,
      "last": null,
      "status": "missing"
    },
    {
      "number": 9,
      "title": "颜色",
      "first": "l2-124",
      "last": "l2-143"
    },
    {
      "number": 10,
      "title": "银行",
      "first": "l2-144",
      "last": "l2-162"
    },
    {
      "number": 11,
      "title": "衣服",
      "first": "l2-163",
      "last": "l2-178"
    },
    {
      "number": 12,
      "title": "在餐厅",
      "first": "l2-179",
      "last": "l2-199"
    },
    {
      "number": 13,
      "title": "书店",
      "first": "l2-200",
      "last": "l2-213"
    },
    {
      "number": 14,
      "title": "租房子",
      "first": "l2-214",
      "last": "l2-231"
    }
  ],
  "3": [
    {
      "number": 1,
      "title": "学习语言",
      "first": "l3-1",
      "last": "l3-18"
    },
    {
      "number": 2,
      "title": "酒店",
      "first": "l3-19",
      "last": "l3-44"
    },
    {
      "number": 3,
      "title": "生活习惯",
      "first": "l3-45",
      "last": "l3-66"
    },
    {
      "number": 4,
      "title": "旅游",
      "first": "l3-67",
      "last": "l3-92"
    },
    {
      "number": 5,
      "title": "快递",
      "first": "l3-93",
      "last": "l3-112"
    },
    {
      "number": 6,
      "title": "咖啡厅",
      "first": "l3-113",
      "last": "l3-137"
    },
    {
      "number": 7,
      "title": "看电影",
      "first": "l3-138",
      "last": "l3-155"
    },
    {
      "number": 8,
      "title": "菜市场",
      "first": "l3-156",
      "last": "l3-179"
    },
    {
      "number": 9,
      "title": "请客",
      "first": "l3-180",
      "last": "l3-195"
    },
    {
      "number": 10,
      "title": "拍照",
      "first": "l3-196",
      "last": "l3-213"
    },
    {
      "number": 11,
      "title": "运动",
      "first": "l3-214",
      "last": "l3-238"
    },
    {
      "number": 12,
      "title": "房间布置",
      "first": "l3-239",
      "last": "l3-257"
    },
    {
      "number": 13,
      "title": "保护环境",
      "first": "l3-258",
      "last": "l3-289"
    },
    {
      "number": 14,
      "title": "谈钱",
      "first": "l3-290",
      "last": "l3-309"
    }
  ],
  "4": [
    {
      "number": 1,
      "title": "介绍",
      "first": "l4-1",
      "last": "l4-32"
    },
    {
      "number": 2,
      "title": "请假",
      "first": "l4-33",
      "last": "l4-54"
    },
    {
      "number": 3,
      "title": "学汉语",
      "first": "l4-55",
      "last": "l4-82"
    },
    {
      "number": 4,
      "title": "网络",
      "first": "l4-83",
      "last": "l4-106"
    },
    {
      "number": 5,
      "title": "点外卖",
      "first": "l4-107",
      "last": "l4-129"
    },
    {
      "number": 6,
      "title": "翻译",
      "first": "l4-130",
      "last": "l4-149"
    },
    {
      "number": 7,
      "title": "机场接人",
      "first": "l4-150",
      "last": "l4-175"
    },
    {
      "number": 8,
      "title": "打车",
      "first": "l4-176",
      "last": "l4-192"
    },
    {
      "number": 9,
      "title": "办公室用品",
      "first": "l4-193",
      "last": "l4-220"
    },
    {
      "number": 10,
      "title": "兑换货币",
      "first": "l4-221",
      "last": "l4-242"
    },
    {
      "number": 11,
      "title": "聊车",
      "first": "l4-243",
      "last": "l4-264"
    },
    {
      "number": 12,
      "title": "娱乐活动",
      "first": "l4-265",
      "last": "l4-287"
    },
    {
      "number": 13,
      "title": "买房",
      "first": "l4-288",
      "last": "l4-317"
    },
    {
      "number": 14,
      "title": "大学专业",
      "first": "l4-318",
      "last": "l4-347"
    }
  ],
  "5": [
    {
      "number": 1,
      "title": "聊天",
      "first": "l5-1",
      "last": "l5-20"
    },
    {
      "number": 2,
      "title": "结交朋友",
      "first": "l5-21",
      "last": "l5-37"
    },
    {
      "number": 3,
      "title": "兴趣爱好",
      "first": "l5-38",
      "last": "l5-59"
    },
    {
      "number": 4,
      "title": "健康",
      "first": "l5-60",
      "last": "l5-80"
    },
    {
      "number": 5,
      "title": "合租",
      "first": "l5-81",
      "last": "l5-101"
    },
    {
      "number": 6,
      "title": "自助餐",
      "first": "l5-102",
      "last": "l5-119"
    },
    {
      "number": 7,
      "title": "维修服务",
      "first": "l5-120",
      "last": "l5-134"
    },
    {
      "number": 8,
      "title": "自驾游",
      "first": "l5-135",
      "last": "l5-154"
    },
    {
      "number": 9,
      "title": "朋友聚会",
      "first": "l5-155",
      "last": "l5-175"
    },
    {
      "number": 10,
      "title": "动物",
      "first": "l5-176",
      "last": "l5-198"
    },
    {
      "number": 11,
      "title": "时间",
      "first": "l5-199",
      "last": "l5-219"
    },
    {
      "number": 12,
      "title": "反义词",
      "first": "l5-220",
      "last": "l5-240"
    },
    {
      "number": 13,
      "title": "在饭馆",
      "first": "l5-241",
      "last": "l5-260"
    },
    {
      "number": 14,
      "title": "考试",
      "first": "l5-261",
      "last": "l5-279"
    }
  ],
  "6": [
    {
      "number": 1,
      "title": "聊工作",
      "first": "l6-1",
      "last": "l6-31"
    },
    {
      "number": 2,
      "title": "面试",
      "first": "l6-32",
      "last": "l6-63"
    },
    {
      "number": 3,
      "title": "节假日",
      "first": "l6-64",
      "last": "l6-103"
    },
    {
      "number": 4,
      "title": "日程安排",
      "first": "l6-104",
      "last": "l6-142"
    },
    {
      "number": 5,
      "title": "谈待遇",
      "first": "l6-143",
      "last": "l6-170"
    },
    {
      "number": 6,
      "title": "仓库管理",
      "first": "l6-171",
      "last": "l6-213"
    },
    {
      "number": 7,
      "title": "新员工入职",
      "first": "l6-214",
      "last": "l6-249"
    },
    {
      "number": 8,
      "title": "旅行社",
      "first": "l6-250",
      "last": "l6-293",
      "status": "partial"
    },
    {
      "number": 9,
      "title": "医院",
      "first": "l6-294",
      "last": "l6-331"
    },
    {
      "number": 10,
      "title": "学会沟通",
      "first": "l6-332",
      "last": "l6-362"
    },
    {
      "number": 11,
      "title": "厨房",
      "first": "l6-363",
      "last": "l6-410"
    },
    {
      "number": 12,
      "title": "谈合作",
      "first": "l6-411",
      "last": "l6-446"
    },
    {
      "number": 13,
      "title": "报告工作",
      "first": "l6-447",
      "last": "l6-482"
    },
    {
      "number": 14,
      "title": "沟通",
      "first": "l6-483",
      "last": "l6-504"
    }
  ]
};
