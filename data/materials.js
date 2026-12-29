/*
 * 站点数据：课程与资料清单（共 29 门课程 / 218 份资料）
 * 新增资料时，把文件放进 assets/files/<课程>/ 后，在对应课程里加一条 material 即可。
 */
window.SITE_DATA = {
  "meta": {
    "name": "华工计院 · 课程考试资料库",
    "school": "华南理工大学 · 计算机科学与工程学院",
    "updated": "2026-12-29",
    "repo": "https://github.com/ZJR-FZD/scut-cs-exam",
    "owner": "ZJR-FZD"
  },
  "types": [
    {
      "key": "recall",
      "label": "回忆卷"
    },
    {
      "key": "notes",
      "label": "知识点 · 重点"
    },
    {
      "key": "exam",
      "label": "往年试卷"
    },
    {
      "key": "answers",
      "label": "参考答案"
    },
    {
      "key": "review",
      "label": "复习题"
    }
  ],
  "courses": [
    {
      "id": "os",
      "no": "01",
      "name": "操作系统",
      "short": "操作系统",
      "en": "Operating Systems",
      "accent": "os",
      "materials": [
        {
          "id": "os-01",
          "title": "回忆卷及重点整理",
          "badge": "回忆卷 + 重点",
          "cats": [
            "recall",
            "notes"
          ],
          "bytes": 1267206,
          "size": "1.2 MB",
          "pdf": "assets/files/os/os-01.pdf",
          "downloadName": "回忆卷及重点整理.pdf"
        },
        {
          "id": "os-02",
          "title": "《操作系统》期末复习总提纲与模拟试题",
          "badge": "复习纲要",
          "cats": [
            "notes",
            "review"
          ],
          "bytes": 484928,
          "size": "474 KB",
          "pdf": "assets/files/os/os-02.pdf",
          "downloadName": "《操作系统》期末复习总提纲与模拟试题.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/os/originals/os-02.docx",
              "name": "操作系统期末复习总提纲与模拟试题.docx",
              "kind": "复习提纲"
            }
          ]
        }
      ],
      "extras": [
        {
          "label": "牛奶墙 · 大题题型精讲",
          "note": "7 种题型，一晚上能看完",
          "url": "https://www.bilibili.com/video/BV1qd4y177eA/"
        }
      ],
      "keywords": [
        "进程调度",
        "银行家算法",
        "页表与快表",
        "inode",
        "SPOOLing",
        "死锁"
      ]
    },
    {
      "id": "co",
      "no": "02",
      "name": "计算机组成原理与体系结构",
      "short": "计组",
      "en": "Computer Organization & Architecture",
      "accent": "blue",
      "materials": [
        {
          "id": "co-01",
          "title": "计算机组成原理复习",
          "badge": "复习课件",
          "cats": [
            "notes"
          ],
          "bytes": 2474639,
          "size": "2.4 MB",
          "pdf": "assets/files/co/co-01.pdf",
          "downloadName": "计算机组成原理复习.pdf",
          "convertedFrom": "PPTX",
          "originals": [
            {
              "label": "PPTX",
              "href": "assets/files/co/originals/co-01.pptx",
              "name": "计算机组成原理复习.pptx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "co-02",
          "title": "2022-2023学年计组期末考大题",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 695031,
          "size": "679 KB",
          "pdf": "assets/files/co/co-02.pdf",
          "downloadName": "2022-2023学年计组期末考大题.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/co/originals/co-02.docx",
              "name": "2022-2023学年计组期末考大题.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "co-03",
          "title": "2024-2025-2学期《计算机组成原理与体系结构》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 437725,
          "size": "427 KB",
          "pdf": "assets/files/co/co-03.pdf",
          "downloadName": "2024-2025-2学期《计算机组成原理与体系结构》A卷.pdf"
        },
        {
          "id": "co-04",
          "title": "2025-2026-2学期《计算机组成原理与体系结构》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 314612,
          "size": "307 KB",
          "pdf": "assets/files/co/co-04.pdf",
          "downloadName": "2025-2026-2学期《计算机组成原理与体系结构》A卷.pdf"
        }
      ],
      "keywords": [
        "补码与浮点数",
        "Cache",
        "寻址方式",
        "微指令",
        "流水线",
        "数据通路",
        "指令系统"
      ],
      "extras": [
        {
          "label": "里昂 408 · 计组大观",
          "note": "一张图串联所有部件，二轮强化",
          "url": "https://www.bilibili.com/video/BV17Wtoz3ETB/"
        }
      ]
    },
    {
      "id": "compiler",
      "no": "03",
      "name": "编译原理",
      "short": "编译原理",
      "en": "Compiler Principles",
      "accent": "plum",
      "materials": [
        {
          "id": "compiler-01",
          "title": "编译原理总复习",
          "badge": "复习课件",
          "cats": [
            "notes"
          ],
          "bytes": 5014886,
          "size": "4.8 MB",
          "pdf": "assets/files/compiler/compiler-01.pdf",
          "downloadName": "编译原理总复习.pdf",
          "convertedFrom": "PPTX",
          "originals": [
            {
              "label": "PPTX",
              "href": "assets/files/compiler/originals/compiler-01.pptx",
              "name": "编译原理总复习.pptx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "compiler-02",
          "title": "编译原理复习提纲与老师要点（2020）",
          "badge": "复习纲要",
          "cats": [
            "notes",
            "review"
          ],
          "pdf": "assets/files/compiler/compiler-02.pdf",
          "downloadName": "编译原理复习提纲与老师要点（2020）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-02.doc",
              "name": "编译复习提纲.doc",
              "kind": "复习提纲"
            }
          ],
          "bytes": 204333,
          "size": "200 KB"
        },
        {
          "id": "compiler-04",
          "title": "2008级《编译原理》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/compiler/compiler-04.pdf",
          "downloadName": "2008级《编译原理》A卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-04.doc",
              "name": "08级编译原理期末考试试卷A.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 445027,
          "size": "435 KB"
        },
        {
          "id": "compiler-05",
          "title": "2009级《编译原理》A卷（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/compiler/compiler-05.pdf",
          "downloadName": "2009级《编译原理》A卷（含答案）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-05.doc",
              "name": "09级编译原理期末考试试卷A.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 360921,
          "size": "352 KB"
        },
        {
          "id": "compiler-06",
          "title": "2010年《编译原理》模拟试题",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/compiler/compiler-06.pdf",
          "downloadName": "2010年《编译原理》模拟试题.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-06.doc",
              "name": "2010编译模拟试题.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 153037,
          "size": "149 KB"
        },
        {
          "id": "compiler-07",
          "title": "2011年《编译原理》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/compiler/compiler-07.pdf",
          "downloadName": "2011年《编译原理》A卷及答案.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-07.doc",
              "name": "2011年编译原理期末考试试卷A答案(1).doc",
              "kind": "答案"
            }
          ],
          "bytes": 476323,
          "size": "465 KB"
        },
        {
          "id": "compiler-08",
          "title": "2012年《编译原理》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/compiler/compiler-08.pdf",
          "downloadName": "2012年《编译原理》A卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-08.doc",
              "name": "2012年编译原理期末考试试卷A1.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 463726,
          "size": "453 KB"
        },
        {
          "id": "compiler-09",
          "title": "2012年《编译原理》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/compiler/compiler-09.pdf",
          "downloadName": "2012年《编译原理》B卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-09.doc",
              "name": "2012年编译原理期末考试试卷B1.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 456544,
          "size": "446 KB"
        },
        {
          "id": "compiler-10",
          "title": "《编译原理》期末试卷 A 及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/compiler/compiler-10.pdf",
          "downloadName": "《编译原理》期末试卷 A 及答案.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-10.doc",
              "name": "编译原理A卷.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-10-answer.doc",
              "name": "编译原理期末考试试卷答案.doc",
              "kind": "答案"
            }
          ],
          "bytes": 532724,
          "size": "520 KB"
        },
        {
          "id": "compiler-11",
          "title": "《编译原理》模拟试题（含答案）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/compiler/compiler-11.pdf",
          "downloadName": "《编译原理》模拟试题（含答案）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-11.doc",
              "name": "编译模拟试题.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/compiler/originals/compiler-11-answer.doc",
              "name": "编译模拟试题答案.doc",
              "kind": "答案"
            }
          ],
          "bytes": 295183,
          "size": "288 KB"
        }
      ],
      "keywords": [
        "词法分析",
        "语法分析",
        "LL(1)",
        "LR 分析",
        "语义分析",
        "中间代码",
        "代码优化",
        "目标代码"
      ]
    },
    {
      "id": "dm",
      "no": "04",
      "name": "离散数学",
      "short": "离散数学",
      "en": "Discrete Mathematics",
      "accent": "plum",
      "materials": [
        {
          "id": "dm-01",
          "title": "2023级《离散数学》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 135722,
          "size": "133 KB",
          "pdf": "assets/files/dm/dm-01.pdf",
          "downloadName": "2023级《离散数学》期末回忆版.pdf"
        },
        {
          "id": "dm-02",
          "title": "2008年《离散数学》试卷A（辅修）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 388758,
          "size": "380 KB",
          "pdf": "assets/files/dm/dm-02.pdf",
          "downloadName": "2008年《离散数学》试卷A（辅修）及答案.pdf"
        },
        {
          "id": "dm-03",
          "title": "2012年《离散数学》A卷（全英文，含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 281392,
          "size": "275 KB",
          "pdf": "assets/files/dm/dm-03.pdf",
          "downloadName": "2012年《离散数学》A卷（全英文，含答案）.pdf"
        },
        {
          "id": "dm-04",
          "title": "2013年《离散数学》B卷（全英文）",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 198310,
          "size": "194 KB",
          "pdf": "assets/files/dm/dm-04.pdf",
          "downloadName": "2013年《离散数学》B卷（全英文）.pdf"
        },
        {
          "id": "dm-05",
          "title": "2019年《离散数学》A卷（全英文）",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 329498,
          "size": "322 KB",
          "pdf": "assets/files/dm/dm-05.pdf",
          "downloadName": "2019年《离散数学》A卷（全英文）.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/dm/originals/dm-05.docx",
              "name": "2019离散数学A卷.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "dm-06",
          "title": "2019-2020学年第一学期《离散数学》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 695132,
          "size": "679 KB",
          "pdf": "assets/files/dm/dm-06.pdf",
          "downloadName": "2019-2020学年第一学期《离散数学》期末试卷.pdf"
        },
        {
          "id": "dm-07",
          "title": "2021-2022学年第一学期《离散数学》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 644129,
          "size": "629 KB",
          "pdf": "assets/files/dm/dm-07.pdf",
          "downloadName": "2021-2022学年第一学期《离散数学》期末试卷.pdf"
        },
        {
          "id": "dm-08",
          "title": "2022-2023学年第一学期《离散数学》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 1010807,
          "size": "987 KB",
          "pdf": "assets/files/dm/dm-08.pdf",
          "downloadName": "2022-2023学年第一学期《离散数学》期末试卷.pdf"
        },
        {
          "id": "dm-09",
          "title": "离散数学上机练习题",
          "badge": "上机练习",
          "cats": [
            "review"
          ],
          "bytes": 385228,
          "size": "376 KB",
          "pdf": "assets/files/dm/dm-09.pdf",
          "downloadName": "离散数学上机练习题.pdf"
        },
        {
          "id": "dm-10",
          "title": "离散数学上机错题整理",
          "badge": "上机错题",
          "cats": [
            "review"
          ],
          "bytes": 4440545,
          "size": "4.2 MB",
          "pdf": "assets/files/dm/dm-10.pdf",
          "downloadName": "离散数学上机错题整理.pdf"
        }
      ],
      "keywords": [
        "命题逻辑",
        "谓词逻辑",
        "集合与关系",
        "等价关系",
        "图论",
        "树",
        "代数系统",
        "群与格",
        "布尔代数"
      ]
    },
    {
      "id": "logic",
      "no": "05",
      "name": "数字逻辑",
      "short": "数字逻辑",
      "en": "Digital Logic",
      "accent": "cyan",
      "materials": [
        {
          "id": "logic-02",
          "title": "26数字逻辑",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 1447333,
          "size": "1.4 MB",
          "pdf": "assets/files/logic/logic-02.pdf",
          "downloadName": "26数字逻辑.pdf"
        },
        {
          "id": "logic-03",
          "title": "2018《数字逻辑》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2627657,
          "size": "2.5 MB",
          "pdf": "assets/files/logic/logic-03.pdf",
          "downloadName": "2018《数字逻辑》A卷.pdf"
        },
        {
          "id": "logic-04",
          "title": "2022学年第2学期《数字逻辑》A卷答案及评分标准",
          "badge": "答案及评分标准",
          "cats": [
            "answers"
          ],
          "bytes": 534324,
          "size": "522 KB",
          "pdf": "assets/files/logic/logic-04.pdf",
          "downloadName": "2022学年第2学期《数字逻辑》A卷答案及评分标准.pdf"
        },
        {
          "id": "logic-05",
          "title": "2023级《数字逻辑》复习大纲",
          "badge": "复习纲要",
          "cats": [
            "notes",
            "review"
          ],
          "pdf": "assets/files/logic/logic-05.pdf",
          "downloadName": "2023级《数字逻辑》复习大纲.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/logic/originals/logic-05.doc",
              "name": "计算机学院数字逻辑2023级复习大纲.doc",
              "kind": "复习大纲"
            }
          ],
          "bytes": 1050329,
          "size": "1.0 MB"
        }
      ],
      "keywords": [
        "卡诺图",
        "组合逻辑",
        "时序逻辑",
        "状态机",
        "触发器",
        "Verilog",
        "译码器",
        "有限状态机"
      ]
    },
    {
      "id": "db",
      "no": "06",
      "name": "数据库系统概论",
      "short": "数据库",
      "en": "Database Systems",
      "accent": "lime",
      "materials": [
        {
          "id": "db-01",
          "title": "2019-2020-2学期《数据库》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 238681,
          "size": "233 KB",
          "pdf": "assets/files/db/db-01.pdf",
          "downloadName": "2019-2020-2学期《数据库》A卷.pdf"
        },
        {
          "id": "db-02",
          "title": "2022《数据库系统概论》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 341798,
          "size": "334 KB",
          "pdf": "assets/files/db/db-02.pdf",
          "downloadName": "2022《数据库系统概论》A卷.pdf"
        },
        {
          "id": "db-03",
          "title": "《数据库系统概论》考试样题",
          "badge": "考试样题",
          "cats": [
            "exam"
          ],
          "bytes": 509463,
          "size": "498 KB",
          "pdf": "assets/files/db/db-03.pdf",
          "downloadName": "《数据库系统概论》考试样题.pdf"
        }
      ],
      "keywords": [
        "关系代数",
        "SQL",
        "范式",
        "事务",
        "并发控制",
        "E-R 图",
        "封锁协议"
      ]
    },
    {
      "id": "net",
      "no": "07",
      "name": "计算机网络",
      "short": "计算机网络",
      "en": "Computer Networks",
      "accent": "net",
      "keywords": [
        "OSI 七层",
        "TCP/IP",
        "编码与调制",
        "奈氏准则",
        "香农公式",
        "CRC",
        "可靠传输",
        "IP 与子网划分",
        "CIDR",
        "TCP 三次握手",
        "RIP"
      ],
      "materials": [
        {
          "id": "net-01",
          "title": "计算机网络复习",
          "badge": "复习课件",
          "cats": [
            "notes"
          ],
          "bytes": 6086170,
          "size": "5.8 MB",
          "pdf": "assets/files/net/net-01.pdf",
          "downloadName": "计算机网络复习.pdf",
          "convertedFrom": "PPTX",
          "originals": [
            {
              "label": "PPTX",
              "href": "assets/files/net/originals/net-01.pptx",
              "name": "计算机网络复习.pptx",
              "kind": "原卷"
            }
          ]
        }
      ]
    },
    {
      "id": "security",
      "no": "08",
      "name": "计算机网络安全",
      "short": "网络安全",
      "en": "Computer Network Security",
      "accent": "security",
      "materials": [
        {
          "id": "security-01",
          "title": "知识点归纳（第 1–8 讲）",
          "badge": "知识点归纳",
          "cats": [
            "notes"
          ],
          "bytes": 7741128,
          "size": "7.4 MB",
          "pdf": "assets/files/security/security-01.pdf",
          "downloadName": "知识点归纳.pdf"
        },
        {
          "id": "security-02",
          "title": "回忆卷（2025-2026）",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 162013,
          "size": "158 KB",
          "pdf": "assets/files/security/security-02.pdf",
          "downloadName": "网络安全回忆卷（2025-2026）.pdf"
        }
      ],
      "keywords": [
        "安全属性",
        "ARP 欺骗",
        "DoS",
        "防火墙 ACL",
        "Snort",
        "VPN",
        "入侵检测"
      ]
    },
    {
      "id": "crypto",
      "no": "09",
      "name": "密码学与安全协议",
      "short": "密码学",
      "en": "Cryptography & Security Protocols",
      "accent": "rose",
      "materials": [
        {
          "id": "crypto-01",
          "title": "2026-2027学年《密码学与安全协议》期末试卷回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 188376,
          "size": "184 KB",
          "pdf": "assets/files/crypto/crypto-01.pdf",
          "downloadName": "2026-2027学年《密码学与安全协议》期末试卷回忆版.pdf"
        }
      ],
      "keywords": [
        "对称加密",
        "公钥密码",
        "Hash",
        "数字签名",
        "安全协议",
        "认证",
        "密钥交换",
        "RSA"
      ]
    },
    {
      "id": "ism",
      "no": "10",
      "name": "信息安全数学基础",
      "short": "信息安全数学",
      "en": "Mathematics for Information Security",
      "accent": "slate",
      "materials": [
        {
          "id": "ism-01",
          "title": "《信息安全数学基础》试卷A",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 358250,
          "size": "350 KB",
          "pdf": "assets/files/ism/ism-01.pdf",
          "downloadName": "《信息安全数学基础》试卷A.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/ism/originals/ism-01.doc",
              "name": "《信息安全数学基础》试卷A.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ism-02",
          "title": "2025级《信息安全数学基础》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/ism/ism-02.pdf",
          "downloadName": "2025级《信息安全数学基础》期末回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ism/originals/ism-02.docx",
              "name": "信息安全数学基础2025回忆版.docx",
              "kind": "回忆版"
            }
          ],
          "bytes": 319035,
          "size": "312 KB"
        }
      ],
      "keywords": [
        "整除",
        "同余",
        "欧拉定理",
        "群环域",
        "有限域",
        "原根",
        "RSA",
        "数论"
      ]
    },
    {
      "id": "web",
      "no": "11",
      "name": "网络应用架构设计与开发",
      "short": "网络架构",
      "en": "Web Application Architecture & Development",
      "accent": "web",
      "materials": [
        {
          "id": "web-01",
          "title": "Web 后端知识点整理",
          "badge": "知识点整理",
          "cats": [
            "notes"
          ],
          "bytes": 8443332,
          "size": "8.1 MB",
          "pdf": "assets/files/web/web-01.pdf",
          "downloadName": "Web后端知识点整理.pdf"
        },
        {
          "id": "web-02",
          "title": "回忆卷（2025-2026）及参考代码",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 443483,
          "size": "433 KB",
          "pdf": "assets/files/web/web-02.pdf",
          "downloadName": "网络架构回忆卷（2025-2026）及参考代码.pdf"
        }
      ],
      "keywords": [
        "HTTP",
        "Tomcat",
        "Servlet",
        "JSP",
        "Session / Cookie",
        "JDBC"
      ]
    },
    {
      "id": "se",
      "no": "12",
      "name": "软件工程",
      "short": "软件工程",
      "en": "Software Engineering",
      "accent": "se",
      "materials": [
        {
          "id": "se-01",
          "title": "复习手册 · 重点整理",
          "badge": "复习重点",
          "cats": [
            "notes"
          ],
          "bytes": 1163152,
          "size": "1.1 MB",
          "pdf": "assets/files/se/se-01.pdf",
          "downloadName": "软件工程与开发流程复习手册.pdf"
        },
        {
          "id": "se-02",
          "title": "试卷回忆版（2023-2024 第一学期）",
          "badge": "回忆版试卷",
          "cats": [
            "recall",
            "exam"
          ],
          "bytes": 584536,
          "size": "571 KB",
          "pdf": "assets/files/se/se-02.pdf",
          "downloadName": "试卷回忆版（2023-2024 第一学期）.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/se/originals/se-02.docx",
              "name": "2023-2024-1学期计院软件工程试卷记忆版.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "se-03",
          "title": "期末试卷 B 卷（2021-2022 第一学期）",
          "badge": "往年真题",
          "cats": [
            "exam"
          ],
          "bytes": 417209,
          "size": "407 KB",
          "pdf": "assets/files/se/se-03.pdf",
          "downloadName": "期末试卷 B 卷（2021-2022 第一学期）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/se/originals/se-03.doc",
              "name": "2021-2022-1学期《软件工程》B卷.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "se-04",
          "title": "2026-2027学年《软件工程》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/se/se-04.pdf",
          "downloadName": "2026-2027学年《软件工程》期末回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/se/originals/se-04.docx",
              "name": "2026-2027学年软件工程回忆版.docx",
              "kind": "回忆版"
            }
          ],
          "bytes": 71462,
          "size": "70 KB"
        }
      ],
      "keywords": [
        "软件生命周期",
        "UML",
        "DFD / ER 图",
        "白盒与黑盒测试",
        "敏捷开发",
        "软件质量"
      ]
    },
    {
      "id": "ds",
      "no": "13",
      "name": "数据结构",
      "short": "数据结构",
      "en": "Data Structures",
      "accent": "pine",
      "keywords": [
        "数组",
        "链表",
        "栈",
        "队列",
        "树",
        "二叉树",
        "图",
        "遍历",
        "排序",
        "查找",
        "哈希"
      ],
      "materials": [
        {
          "id": "ds-01",
          "title": "2024-2025-1学期《数据结构》A卷（全英文）",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/ds/ds-01.pdf",
          "downloadName": "2024-2025-1学期《数据结构》A卷（全英文）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/ds/originals/ds-01.doc",
              "name": "2024-A-数据结构.doc",
              "kind": "原卷"
            }
          ],
          "bytes": 439823,
          "size": "430 KB"
        },
        {
          "id": "ds-02",
          "title": "2021级《数据结构》回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/ds/ds-02.pdf",
          "downloadName": "2021级《数据结构》回忆版.pdf",
          "bytes": 118668,
          "size": "116 KB",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ds/originals/ds-02.docx",
              "name": "2021级数据结构内容回忆.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ds-03",
          "title": "2022级《数据结构》回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/ds/ds-03.pdf",
          "downloadName": "2022级《数据结构》回忆版.pdf",
          "bytes": 93663,
          "size": "91 KB",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ds/originals/ds-03.docx",
              "name": "2022级数据结构回忆版.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ds-04",
          "title": "2025年《数据结构》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/ds/ds-04.pdf",
          "downloadName": "2025年《数据结构》期末回忆版.pdf",
          "bytes": 52027,
          "size": "51 KB",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ds/originals/ds-04.docx",
              "name": "数据结构2025期末回忆版.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ds-05",
          "title": "2005级电类联合班《数据结构》期末 B 卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/ds/ds-05.pdf",
          "downloadName": "2005级电类联合班《数据结构》期末 B 卷.pdf",
          "bytes": 239230,
          "size": "234 KB",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/ds/originals/ds-05.doc",
              "name": "2005级电类联合班数据结构课程期末考试正式卷B.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ds-06",
          "title": "2010年《数据结构》模拟试题及答案",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-06.pdf",
          "downloadName": "2010年《数据结构》模拟试题及答案.pdf",
          "bytes": 137691,
          "size": "134 KB"
        },
        {
          "id": "ds-07",
          "title": "《数据结构》期末模拟试卷及参考答案（十套）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-07.pdf",
          "downloadName": "《数据结构》期末模拟试卷及参考答案（十套）.pdf",
          "bytes": 1580308,
          "size": "1.5 MB"
        },
        {
          "id": "ds-08",
          "title": "《数据结构》试卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/ds/ds-08.pdf",
          "downloadName": "《数据结构》试卷及答案.pdf",
          "bytes": 276773,
          "size": "270 KB"
        },
        {
          "id": "ds-09",
          "title": "《数据结构》试卷（一）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/ds/ds-09.pdf",
          "downloadName": "《数据结构》试卷（一）及答案.pdf",
          "bytes": 647552,
          "size": "632 KB"
        },
        {
          "id": "ds-10",
          "title": "《数据结构》试卷（二）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-10.pdf",
          "downloadName": "《数据结构》试卷（二）.pdf",
          "bytes": 169087,
          "size": "165 KB"
        },
        {
          "id": "ds-11",
          "title": "《数据结构》试卷（三）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-11.pdf",
          "downloadName": "《数据结构》试卷（三）.pdf",
          "bytes": 142769,
          "size": "139 KB"
        },
        {
          "id": "ds-12",
          "title": "《数据结构》试卷（四）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-12.pdf",
          "downloadName": "《数据结构》试卷（四）.pdf",
          "bytes": 141913,
          "size": "139 KB"
        },
        {
          "id": "ds-13",
          "title": "《数据结构》试卷（六）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-13.pdf",
          "downloadName": "《数据结构》试卷（六）.pdf",
          "bytes": 139972,
          "size": "137 KB"
        },
        {
          "id": "ds-14",
          "title": "《数据结构》试卷（七）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-14.pdf",
          "downloadName": "《数据结构》试卷（七）.pdf",
          "bytes": 136872,
          "size": "134 KB"
        },
        {
          "id": "ds-15",
          "title": "《数据结构》试卷（八）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-15.pdf",
          "downloadName": "《数据结构》试卷（八）.pdf",
          "bytes": 142991,
          "size": "140 KB"
        },
        {
          "id": "ds-16",
          "title": "《数据结构》试卷（十）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-16.pdf",
          "downloadName": "《数据结构》试卷（十）.pdf",
          "bytes": 170149,
          "size": "166 KB"
        },
        {
          "id": "ds-17",
          "title": "《数据结构》试题 1",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-17.pdf",
          "downloadName": "《数据结构》试题 1.pdf",
          "bytes": 172592,
          "size": "169 KB"
        },
        {
          "id": "ds-18",
          "title": "《数据结构》试题 2",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-18.pdf",
          "downloadName": "《数据结构》试题 2.pdf",
          "bytes": 149970,
          "size": "146 KB"
        },
        {
          "id": "ds-19",
          "title": "《数据结构》试题 3",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-19.pdf",
          "downloadName": "《数据结构》试题 3.pdf",
          "bytes": 149385,
          "size": "146 KB"
        },
        {
          "id": "ds-20",
          "title": "《数据结构》试题 4",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-20.pdf",
          "downloadName": "《数据结构》试题 4.pdf",
          "bytes": 139471,
          "size": "136 KB"
        },
        {
          "id": "ds-21",
          "title": "《数据结构》试题 5",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-21.pdf",
          "downloadName": "《数据结构》试题 5.pdf",
          "bytes": 270005,
          "size": "264 KB"
        },
        {
          "id": "ds-22",
          "title": "《数据结构》考试样题一及答案",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-22.pdf",
          "downloadName": "《数据结构》考试样题一及答案.pdf",
          "bytes": 128285,
          "size": "125 KB"
        },
        {
          "id": "ds-23",
          "title": "《数据结构》考试样题二及答案",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-23.pdf",
          "downloadName": "《数据结构》考试样题二及答案.pdf",
          "bytes": 89182,
          "size": "87 KB"
        },
        {
          "id": "ds-24",
          "title": "《数据结构》考试样题三及答案",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "pdf": "assets/files/ds/ds-24.pdf",
          "downloadName": "《数据结构》考试样题三及答案.pdf",
          "bytes": 108499,
          "size": "106 KB"
        },
        {
          "id": "ds-25",
          "title": "《数据结构与算法》A 卷（英文，含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/ds/ds-25.pdf",
          "downloadName": "《数据结构与算法》A 卷（英文，含答案）.pdf",
          "bytes": 294716,
          "size": "288 KB"
        },
        {
          "id": "ds-26",
          "title": "《数据结构与算法》B 卷（英文，含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "pdf": "assets/files/ds/ds-26.pdf",
          "downloadName": "《数据结构与算法》B 卷（英文，含答案）.pdf",
          "bytes": 364055,
          "size": "356 KB"
        },
        {
          "id": "ds-27",
          "title": "《理学院数学系数据结构》试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/ds/ds-27.pdf",
          "downloadName": "《理学院数学系数据结构》试卷.pdf",
          "bytes": 295433,
          "size": "289 KB"
        },
        {
          "id": "ds-28",
          "title": "《数据结构》旧年卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/ds/ds-28.pdf",
          "downloadName": "《数据结构》旧年卷.pdf",
          "bytes": 439856,
          "size": "430 KB",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/ds/originals/ds-28.doc",
              "name": "数据结构旧年卷.doc",
              "kind": "原卷"
            }
          ]
        }
      ],
      "extras": [
        {
          "label": "蓝不过海呀 · 数据结构合集",
          "note": "树、图等章节系统讲解",
          "url": "https://www.bilibili.com/video/BV1xeV5zYEuZ/"
        }
      ]
    },
    {
      "id": "algo",
      "no": "14",
      "name": "算法设计与分析",
      "short": "算法设计",
      "en": "Algorithm Design & Analysis",
      "accent": "blue",
      "materials": [
        {
          "id": "algo-01",
          "title": "2023-2024-2学期《算法设计与分析》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 145443,
          "size": "142 KB",
          "pdf": "assets/files/algo/algo-01.pdf",
          "downloadName": "2023-2024-2学期《算法设计与分析》B卷及答案.pdf"
        },
        {
          "id": "algo-02",
          "title": "2024-2025-2学期《算法设计与分析》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 60136,
          "size": "59 KB",
          "pdf": "assets/files/algo/algo-02.pdf",
          "downloadName": "2024-2025-2学期《算法设计与分析》A卷.pdf"
        },
        {
          "id": "algo-03",
          "title": "2023-2024-2学期《算法设计与分析》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "pdf": "assets/files/algo/algo-03.pdf",
          "downloadName": "2023-2024-2学期《算法设计与分析》期末回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/algo/originals/algo-03.docx",
              "name": "23-24（2）算法设计与分析(1).docx",
              "kind": "回忆版"
            }
          ],
          "bytes": 212147,
          "size": "207 KB"
        }
      ],
      "keywords": [
        "时间复杂度",
        "分治",
        "动态规划",
        "贪心",
        "回溯",
        "分支限界",
        "图算法",
        "NP"
      ],
      "extras": [
        {
          "label": "笛霸格 · 算法设计与分析期末速成",
          "note": "闪击及格线，考点串讲",
          "url": "https://www.bilibili.com/video/BV1bJ4m1H75P/"
        }
      ]
    },
    {
      "id": "ai",
      "no": "15",
      "name": "人工智能导论",
      "short": "人工智能",
      "en": "Introduction to Artificial Intelligence",
      "accent": "plum",
      "materials": [
        {
          "id": "ai-01",
          "title": "人工智能复习题-2024",
          "badge": "复习题",
          "cats": [
            "review",
            "notes"
          ],
          "bytes": 914953,
          "size": "894 KB",
          "pdf": "assets/files/ai/ai-01.pdf",
          "downloadName": "人工智能复习题-2024.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ai/originals/ai-01.docx",
              "name": "人工智能复习题-2024.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "ai-02",
          "title": "2025-2026学年第二学期人工智能导论期末考回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 477083,
          "size": "466 KB",
          "pdf": "assets/files/ai/ai-02.pdf",
          "downloadName": "2025-2026学年第二学期人工智能导论期末考回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/ai/originals/ai-02.docx",
              "name": "2025-2026学年第二学期人工智能导论期末考回忆版.docx",
              "kind": "原卷"
            }
          ]
        }
      ],
      "keywords": [
        "状态空间搜索",
        "A*",
        "启发函数",
        "α-β 剪枝",
        "机器学习",
        "深度学习",
        "强化学习",
        "神经网络"
      ]
    },
    {
      "id": "cloud",
      "no": "16",
      "name": "高性能云计算",
      "short": "高性能云计算",
      "en": "High-Performance Cloud Computing",
      "accent": "cloud",
      "materials": [
        {
          "id": "cloud-01",
          "title": "回忆卷及重点整理",
          "badge": "回忆卷 + 重点",
          "cats": [
            "recall",
            "notes"
          ],
          "bytes": 1923966,
          "size": "1.8 MB",
          "pdf": "assets/files/cloud/cloud-01.pdf",
          "downloadName": "回忆卷及重点整理.pdf"
        }
      ],
      "keywords": [
        "网络拓扑",
        "SMP / MPP / Cluster",
        "BSP / logP",
        "MPI",
        "OpenMP"
      ]
    },
    {
      "id": "cpp",
      "no": "17",
      "name": "C++程序设计（一）",
      "short": "C++程序设计（一）",
      "en": "C++ Programming I",
      "accent": "blue",
      "materials": [
        {
          "id": "cpp-12",
          "title": "2005年《高级语言程序设计（C++I）》试卷（含参考答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 275792,
          "size": "269 KB",
          "pdf": "assets/files/cpp/cpp-12.pdf",
          "downloadName": "2005年《高级语言程序设计（C++I）》试卷（含参考答案）.pdf"
        },
        {
          "id": "cpp-13",
          "title": "2007级《高级语言程序设计（C++I）》试卷A（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 240836,
          "size": "235 KB",
          "pdf": "assets/files/cpp/cpp-13.pdf",
          "downloadName": "2007级《高级语言程序设计（C++I）》试卷A（含答案）.pdf"
        },
        {
          "id": "cpp-14",
          "title": "2008年《高级语言程序设计I》试卷A（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 217523,
          "size": "212 KB",
          "pdf": "assets/files/cpp/cpp-14.pdf",
          "downloadName": "2008年《高级语言程序设计I》试卷A（含答案）.pdf"
        },
        {
          "id": "cpp-15",
          "title": "2008-2009(2)《高级程序设计语言C++》试卷B（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 201753,
          "size": "197 KB",
          "pdf": "assets/files/cpp/cpp-15.pdf",
          "downloadName": "2008-2009(2)《高级程序设计语言C++》试卷B（含答案）.pdf"
        },
        {
          "id": "cpp-16",
          "title": "2009级《C++程序设计（I）》试卷A（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 258020,
          "size": "252 KB",
          "pdf": "assets/files/cpp/cpp-16.pdf",
          "downloadName": "2009级《C++程序设计（I）》试卷A（含答案）.pdf"
        },
        {
          "id": "cpp-17",
          "title": "2009级（理学院数学系）《C++程序设计》试卷B及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 350889,
          "size": "343 KB",
          "pdf": "assets/files/cpp/cpp-17.pdf",
          "downloadName": "2009级（理学院数学系）《C++程序设计》试卷B及答案.pdf"
        },
        {
          "id": "cpp-19",
          "title": "2011级《C++程序设计》试卷（含答案）",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 275673,
          "size": "269 KB",
          "pdf": "assets/files/cpp/cpp-19.pdf",
          "downloadName": "2011级《C++程序设计》试卷（含答案）.pdf"
        },
        {
          "id": "cpp-01",
          "title": "2014-2015(1)《高级程序设计语言C++(1)》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 471966,
          "size": "461 KB",
          "pdf": "assets/files/cpp/cpp-01.pdf",
          "downloadName": "2014-2015(1)《高级程序设计语言C++(1)》A卷及答案.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-01.doc",
              "name": "2014-2015(1)《高级程序设计语言C++(1)》A卷及答案.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "cpp-02",
          "title": "2015-2016(1)《C++程序设计基础》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 550920,
          "size": "538 KB",
          "pdf": "assets/files/cpp/cpp-02.pdf",
          "downloadName": "2015-2016(1)《C++程序设计基础》A卷及答案.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-02.doc",
              "name": "2015-2016(1)《C++程序设计基础》A卷及答案.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "cpp-03",
          "title": "2016-2017(1)《C++程序设计基础》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 377659,
          "size": "369 KB",
          "pdf": "assets/files/cpp/cpp-03.pdf",
          "downloadName": "2016-2017(1)《C++程序设计基础》A卷及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-03.doc",
              "name": "2016-2017(1)《C++程序设计基础》A卷.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-04.doc",
              "name": "2016-2017(1)《C++程序设计基础》A卷参考答案.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "cpp-05",
          "title": "2016-2017(1)《C++程序设计基础》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 292147,
          "size": "285 KB",
          "pdf": "assets/files/cpp/cpp-05.pdf",
          "downloadName": "2016-2017(1)《C++程序设计基础》B卷及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-05.doc",
              "name": "2016-2017(1)《C++程序设计基础》B卷.doc",
              "kind": "原卷"
            },
            {
              "label": "DOCX",
              "href": "assets/files/cpp/originals/cpp-06.docx",
              "name": "2016-2017(1)《C++程序设计基础》B卷参考答案.docx",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "cpp-22",
          "title": "2018-2019学年《高级语言程序设计（C++）（上）》B卷及参考答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 219084,
          "size": "214 KB",
          "pdf": "assets/files/cpp/cpp-22.pdf",
          "downloadName": "2018-2019学年《高级语言程序设计（C++）（上）》B卷及参考答案.pdf"
        },
        {
          "id": "cpp-23",
          "title": "2021-2022-2学期《C++程序设计基础》试卷B及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2204081,
          "size": "2152 KB",
          "pdf": "assets/files/cpp/cpp-23.pdf",
          "downloadName": "2021-2022-2学期《C++程序设计基础》试卷B及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-24.doc",
              "name": "2021-2022-2学期《C++程序设计基础》B卷答卷.doc",
              "kind": "答卷"
            }
          ]
        },
        {
          "id": "cpp-28",
          "title": "2023-2024-1学期《C++程序设计基础》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 8115055,
          "size": "7925 KB",
          "pdf": "assets/files/cpp/cpp-28.pdf",
          "downloadName": "2023-2024-1学期《C++程序设计基础》A卷.pdf"
        },
        {
          "id": "cpp-29",
          "title": "《C++程序设计》试卷（吴老师卷）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 344401,
          "size": "336 KB",
          "pdf": "assets/files/cpp/cpp-29.pdf",
          "downloadName": "《C++程序设计》试卷（吴老师卷）及答案.pdf"
        },
        {
          "id": "cpp-31",
          "title": "《C++程序设计试卷》（卷二）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 316418,
          "size": "309 KB",
          "pdf": "assets/files/cpp/cpp-31.pdf",
          "downloadName": "《C++程序设计试卷》（卷二）及答案.pdf"
        },
        {
          "id": "cpp-33",
          "title": "《C程序设计》期末试卷A",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 148478,
          "size": "145 KB",
          "pdf": "assets/files/cpp/cpp-33.pdf",
          "downloadName": "《C程序设计》期末试卷A.pdf"
        }
      ],
      "keywords": [
        "基础语法",
        "数据类型",
        "控制结构",
        "函数",
        "数组",
        "指针",
        "引用",
        "结构体"
      ]
    },
    {
      "id": "cpp2",
      "no": "18",
      "name": "C++程序设计（二）",
      "short": "C++程序设计（二）",
      "en": "C++ Programming II",
      "accent": "se",
      "keywords": [
        "类与对象",
        "构造函数",
        "继承",
        "多态",
        "虚函数",
        "运算符重载",
        "模板",
        "异常",
        "STL"
      ],
      "materials": [
        {
          "id": "cpp-20",
          "title": "2016年《C++程序设计（II）》试卷A及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 336208,
          "size": "328 KB",
          "pdf": "assets/files/cpp/cpp-20.pdf",
          "downloadName": "2016年《C++程序设计（II）》试卷A及答案.pdf"
        },
        {
          "id": "cpp-07",
          "title": "2017-2018-2学期《高级语言程序设计（2）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 261761,
          "size": "256 KB",
          "pdf": "assets/files/cpp/cpp-07.pdf",
          "downloadName": "2017-2018-2学期《高级语言程序设计（2）》A卷及答案.pdf"
        },
        {
          "id": "cpp-25",
          "title": "2022年《C++程序设计》全英文试卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 295843,
          "size": "289 KB",
          "pdf": "assets/files/cpp/cpp-25.pdf",
          "downloadName": "2022年《C++程序设计》全英文试卷及答案.pdf"
        },
        {
          "id": "cpp-09",
          "title": "《C++Ⅱ》试卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 261225,
          "size": "255 KB",
          "pdf": "assets/files/cpp/cpp-09.pdf",
          "downloadName": "《C++Ⅱ》试卷及答案.pdf"
        },
        {
          "id": "cpp-10",
          "title": "【包打听】c++试卷-2211",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 200601,
          "size": "196 KB",
          "pdf": "assets/files/cpp/cpp-10.pdf",
          "downloadName": "【包打听】c++试卷-2211.pdf"
        },
        {
          "id": "cpp-27",
          "title": "2022-2023-2学期《高级语言程序设计（C++）（二）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 889515,
          "size": "869 KB",
          "pdf": "assets/files/cpp/cpp-27.pdf",
          "downloadName": "2022-2023-2学期《高级语言程序设计（C++）（二）》A卷.pdf"
        },
        {
          "id": "cpp-08",
          "title": "2025-2026-1学期《高级语言程序设计(C++)(二)》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 629631,
          "size": "615 KB",
          "pdf": "assets/files/cpp/cpp-08.pdf",
          "downloadName": "2025-2026-1学期《高级语言程序设计(C++)(二)》A卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/cpp/originals/cpp-08.doc",
              "name": "2025-2026-1学期《高级语言程序设计(C++)(二)》A卷.doc",
              "kind": "原卷"
            }
          ]
        }
      ]
    },
    {
      "id": "java",
      "no": "19",
      "name": "Java 程序设计",
      "short": "Java",
      "en": "Java Programming",
      "accent": "rose",
      "materials": [
        {
          "id": "java-01",
          "title": "Java程序设计复习题",
          "badge": "复习题",
          "cats": [
            "review",
            "notes"
          ],
          "bytes": 728450,
          "size": "711 KB",
          "pdf": "assets/files/java/java-01.pdf",
          "downloadName": "Java程序设计复习题.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/java/originals/java-01.docx",
              "name": "Java程序设计复习题.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "java-02",
          "title": "Java 选择题题库（全英文）",
          "badge": "复习题",
          "cats": [
            "review"
          ],
          "bytes": 273956,
          "size": "268 KB",
          "pdf": "assets/files/java/java-02.pdf",
          "downloadName": "Java 选择题题库（全英文）.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/java/originals/java-02.doc",
              "name": "JAVA_选择题题库.doc",
              "kind": "复习题"
            }
          ]
        },
        {
          "id": "java-03",
          "title": "2024年《Java 程序设计》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 133260,
          "size": "130 KB",
          "pdf": "assets/files/java/java-03.pdf",
          "downloadName": "2024年《Java 程序设计》期末回忆版.pdf"
        },
        {
          "id": "java-04",
          "title": "2021年《Java 程序设计》复习大纲",
          "badge": "复习纲要",
          "cats": [
            "notes",
            "review"
          ],
          "bytes": 1659150,
          "size": "1.6 MB",
          "pdf": "assets/files/java/java-04.pdf",
          "downloadName": "2021年《Java 程序设计》复习大纲.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/java/originals/java-04.doc",
              "name": "2021Java程序设计复习大纲.doc",
              "kind": "复习大纲"
            }
          ]
        },
        {
          "id": "java-05",
          "title": "2024-2025-1学期《Java 程序设计》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2990524,
          "size": "2.9 MB",
          "pdf": "assets/files/java/java-05.pdf",
          "downloadName": "2024-2025-1学期《Java 程序设计》A卷.pdf"
        },
        {
          "id": "java-06",
          "title": "2024-2025-1学期《Java 程序设计》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2504895,
          "size": "2.4 MB",
          "pdf": "assets/files/java/java-06.pdf",
          "downloadName": "2024-2025-1学期《Java 程序设计》B卷.pdf"
        }
      ],
      "keywords": [
        "面向对象",
        "继承",
        "接口",
        "异常",
        "集合",
        "多线程",
        "IO",
        "泛型"
      ]
    },
    {
      "id": "embedded",
      "no": "20",
      "name": "嵌入式系统",
      "short": "嵌入式",
      "en": "Embedded Systems",
      "accent": "slate",
      "materials": [
        {
          "id": "embedded-01",
          "title": "2024级《嵌入式系统》B卷回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 253452,
          "size": "248 KB",
          "pdf": "assets/files/embedded/embedded-01.pdf",
          "downloadName": "2024级《嵌入式系统》B卷回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/embedded/originals/embedded-01.docx",
              "name": "2024级《嵌入式系统》B卷回忆版.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "embedded-02",
          "title": "嵌入式系统期末考试真题回忆版复原（仅题目版）",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 239678,
          "size": "234 KB",
          "pdf": "assets/files/embedded/embedded-02.pdf",
          "downloadName": "嵌入式系统期末考试真题回忆版复原（仅题目版）.pdf"
        },
        {
          "id": "embedded-03",
          "title": "《嵌入式系统》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 6148042,
          "size": "5.9 MB",
          "pdf": "assets/files/embedded/embedded-03.pdf",
          "downloadName": "《嵌入式系统》A卷.pdf"
        },
        {
          "id": "embedded-04",
          "title": "《嵌入式系统》复习2025（2024 年复习大纲）",
          "badge": "复习重点",
          "cats": [
            "notes",
            "review"
          ],
          "pdf": "assets/files/embedded/embedded-04.pdf",
          "downloadName": "《嵌入式系统》复习2025（2024年复习大纲）.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/embedded/originals/embedded-04.docx",
              "name": "嵌入式系统复习2025.docx",
              "kind": "复习资料"
            }
          ],
          "bytes": 1662541,
          "size": "1.6 MB"
        }
      ],
      "keywords": [
        "STM32",
        "GPIO",
        "中断",
        "定时器",
        "DMA",
        "ADC",
        "SPI",
        "I2C",
        "UART",
        "ARM"
      ]
    },
    {
      "id": "csintro",
      "no": "21",
      "name": "计算机科学概论",
      "short": "计算机科学概论",
      "en": "Foundations of Computer Science",
      "accent": "bronze",
      "materials": [
        {
          "id": "csintro-01",
          "title": "Foundations of Computer Science Exam Paper A (2021-2022-1)",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 197446,
          "size": "193 KB",
          "pdf": "assets/files/csintro/csintro-01.pdf",
          "downloadName": "Foundations of Computer Science Exam Paper A (2021-2022-1).pdf"
        }
      ],
      "keywords": [
        "计算机基础",
        "数制",
        "逻辑电路",
        "算法",
        "数据结构",
        "计算机网络",
        "英文试卷"
      ]
    },
    {
      "id": "circuit",
      "no": "22",
      "name": "电路与电子技术",
      "short": "电路与电子",
      "en": "Circuit & Electronic Technology",
      "accent": "bronze",
      "materials": [
        {
          "id": "circuit-01",
          "title": "2022级电工回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 641869,
          "size": "627 KB",
          "pdf": "assets/files/circuit/circuit-01.pdf",
          "downloadName": "2022级电工回忆版.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/circuit/originals/circuit-01.docx",
              "name": "2022级电工回忆版.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "circuit-02",
          "title": "2020-2021-1学期《电路与电子技术》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2196976,
          "size": "2.1 MB",
          "pdf": "assets/files/circuit/circuit-02.pdf",
          "downloadName": "2020-2021-1学期《电路与电子技术》A卷.pdf"
        },
        {
          "id": "circuit-03",
          "title": "2023-2024-1学期《电路与电子技术》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2533101,
          "size": "2.4 MB",
          "pdf": "assets/files/circuit/circuit-03.pdf",
          "downloadName": "2023-2024-1学期《电路与电子技术》A卷.pdf"
        },
        {
          "id": "circuit-04",
          "title": "华南理工大学《电工学》（机械类）期末考试试卷二及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 288389,
          "size": "282 KB",
          "pdf": "assets/files/circuit/circuit-04.pdf",
          "downloadName": "华南理工大学《电工学》（机械类）期末考试试卷二及答案.pdf"
        }
      ],
      "keywords": [
        "戴维宁定理",
        "结点电压法",
        "正弦稳态",
        "暂态分析",
        "运算放大器",
        "负反馈",
        "二极管",
        "三极管"
      ],
      "extras": [
        {
          "label": "本校老师 · 电路与电子技术复习课",
          "note": "本校老师录制，期末复习串讲",
          "url": "https://www.bilibili.com/video/BV12dk1YnEzG/"
        }
      ]
    },
    {
      "id": "signal",
      "no": "23",
      "name": "信号处理与通信基础",
      "short": "信号与通信",
      "en": "Signal Processing & Communication Fundamentals",
      "accent": "signal",
      "keywords": [
        "模拟与数字通信",
        "卷积",
        "傅里叶变换",
        "抽样定理",
        "量化",
        "A 律 PCM",
        "信源编码",
        "熵",
        "香农定理",
        "霍夫曼编码"
      ],
      "materials": [
        {
          "id": "signal-01",
          "title": "数据通信原理复习",
          "badge": "复习课件",
          "cats": [
            "notes"
          ],
          "bytes": 4934335,
          "size": "4.7 MB",
          "pdf": "assets/files/signal/signal-01.pdf",
          "downloadName": "数据通信原理复习.pdf",
          "convertedFrom": "PPTX",
          "originals": [
            {
              "label": "PPTX",
              "href": "assets/files/signal/originals/signal-01.pptx",
              "name": "数据通信原理复习.pptx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "signal-02",
          "title": "2026-2027学年《信号处理与通信基础》期末回忆版",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 53402,
          "size": "52 KB",
          "pdf": "assets/files/signal/signal-02.pdf",
          "downloadName": "2026-2027学年《信号处理与通信基础》期末回忆版.pdf"
        }
      ]
    },
    {
      "id": "physics",
      "no": "24",
      "name": "大学物理（一）",
      "short": "大学物理（一）",
      "en": "University Physics I",
      "accent": "amber",
      "materials": [
        {
          "id": "physics-01",
          "title": "大学物理（一）历年真题及详解",
          "badge": "真题汇编",
          "cats": [
            "exam",
            "notes"
          ],
          "bytes": 17590398,
          "size": "17 MB",
          "pdf": "assets/files/physics/physics-01.pdf",
          "downloadName": "大学物理（一）历年真题及详解.pdf"
        },
        {
          "id": "physics-12",
          "title": "2003级《大学物理（I）》期末试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 267332,
          "size": "261 KB",
          "pdf": "assets/files/physics/physics-12.pdf",
          "downloadName": "2003级《大学物理（I）》期末试卷及解答.pdf"
        },
        {
          "id": "physics-13",
          "title": "2004级《大学物理（I）》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 249090,
          "size": "243 KB",
          "pdf": "assets/files/physics/physics-13.pdf",
          "downloadName": "2004级《大学物理（I）》期末试卷.pdf"
        },
        {
          "id": "physics-14",
          "title": "2005级《大学物理（I）》期末试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 246790,
          "size": "241 KB",
          "pdf": "assets/files/physics/physics-14.pdf",
          "downloadName": "2005级《大学物理（I）》期末试卷及解答.pdf"
        },
        {
          "id": "physics-15",
          "title": "2006级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 374238,
          "size": "365 KB",
          "pdf": "assets/files/physics/physics-15.pdf",
          "downloadName": "2006级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-16",
          "title": "2007级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 355092,
          "size": "347 KB",
          "pdf": "assets/files/physics/physics-16.pdf",
          "downloadName": "2007级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-17",
          "title": "2008级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 374160,
          "size": "365 KB",
          "pdf": "assets/files/physics/physics-17.pdf",
          "downloadName": "2008级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-18",
          "title": "2009级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 385253,
          "size": "376 KB",
          "pdf": "assets/files/physics/physics-18.pdf",
          "downloadName": "2009级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-19",
          "title": "2010级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 390620,
          "size": "381 KB",
          "pdf": "assets/files/physics/physics-19.pdf",
          "downloadName": "2010级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-20",
          "title": "2011级《大学物理（I）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 377897,
          "size": "369 KB",
          "pdf": "assets/files/physics/physics-20.pdf",
          "downloadName": "2011级《大学物理（I）》A卷及答案.pdf"
        },
        {
          "id": "physics-02",
          "title": "2012级大学物理（I）期末试卷A卷（4学分）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 859645,
          "size": "839 KB",
          "pdf": "assets/files/physics/physics-02.pdf",
          "downloadName": "2012级大学物理（I）期末试卷A卷（4学分）及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-02.doc",
              "name": "2012级大学物理（I）期末试卷A卷（4学分）.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-03.doc",
              "name": "2012级大学物理（I）期末试卷A卷答案及评分标准.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "physics-04",
          "title": "2013级大学物理（I）期末试卷A卷（4学分）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 644388,
          "size": "629 KB",
          "pdf": "assets/files/physics/physics-04.pdf",
          "downloadName": "2013级大学物理（I）期末试卷A卷（4学分）及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-05.doc",
              "name": "2013级大学物理（I）期末试卷A卷答案及评分标准.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "physics-21",
          "title": "2014级《大学物理（I）》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 4082653,
          "size": "3.9 MB",
          "pdf": "assets/files/physics/physics-21.pdf",
          "downloadName": "2014级《大学物理（I）》期末试卷.pdf"
        },
        {
          "id": "physics-22",
          "title": "2015-2016学年第二学期《大学物理（I）》期末试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 2927746,
          "size": "2.8 MB",
          "pdf": "assets/files/physics/physics-22.pdf",
          "downloadName": "2015-2016学年第二学期《大学物理（I）》期末试卷.pdf"
        },
        {
          "id": "physics-36",
          "title": "2010年《大学物理（一）》模拟题",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "bytes": 233082,
          "size": "228 KB",
          "pdf": "assets/files/physics/physics-36.pdf",
          "downloadName": "2010年《大学物理（上）》模拟题.pdf"
        },
        {
          "id": "physics-34",
          "title": "大学物理（一）期末复习纲要汇编（2010–2024）",
          "badge": "复习纲要",
          "cats": [
            "notes"
          ],
          "bytes": 735435,
          "size": "718 KB",
          "pdf": "assets/files/physics/physics-34.pdf",
          "downloadName": "大学物理（上）期末复习纲要汇编（2010–2024）.pdf"
        },
        {
          "id": "physics-07",
          "title": "2020-2021-2学期《大学物理III（一）》B卷（2020级）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 611537,
          "size": "597 KB",
          "pdf": "assets/files/physics/physics-07.pdf",
          "downloadName": "2020-2021-2学期《大学物理III（一）》B卷（2020级）及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-06.doc",
              "name": "2020级大学物理（I）期末试卷B卷答案及评分标准.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "physics-23",
          "title": "2022级《大学物理III（一）》B卷（4学分）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 766089,
          "size": "748 KB",
          "pdf": "assets/files/physics/physics-23.pdf",
          "downloadName": "2022级《大学物理III（一）》B卷（4学分）及答案.pdf"
        }
      ],
      "keywords": [
        "力学",
        "振动与波",
        "热学",
        "波动光学",
        "相对论",
        "量子基础"
      ]
    },
    {
      "id": "physics2",
      "no": "25",
      "name": "大学物理（二）",
      "short": "大学物理（二）",
      "en": "University Physics II",
      "accent": "teal",
      "keywords": [
        "电磁学",
        "静电场",
        "电势",
        "稳恒磁场",
        "电磁感应",
        "量子物理",
        "相对论"
      ],
      "materials": [
        {
          "id": "physics-24",
          "title": "2003级《大学物理（II）》期末试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 238418,
          "size": "233 KB",
          "pdf": "assets/files/physics/physics-24.pdf",
          "downloadName": "2003级《大学物理（II）》期末试卷及解答.pdf"
        },
        {
          "id": "physics-25",
          "title": "2004级《大学物理（II）》期末试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 249517,
          "size": "244 KB",
          "pdf": "assets/files/physics/physics-25.pdf",
          "downloadName": "2004级《大学物理（II）》期末试卷及解答.pdf"
        },
        {
          "id": "physics-26",
          "title": "2005级《大学物理（II）》A卷试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 240068,
          "size": "234 KB",
          "pdf": "assets/files/physics/physics-26.pdf",
          "downloadName": "2005级《大学物理（II）》A卷试卷及解答.pdf"
        },
        {
          "id": "physics-27",
          "title": "2006级《大学物理（II）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 352472,
          "size": "344 KB",
          "pdf": "assets/files/physics/physics-27.pdf",
          "downloadName": "2006级《大学物理（II）》A卷及答案.pdf"
        },
        {
          "id": "physics-28",
          "title": "2007级《大学物理（II）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 359069,
          "size": "351 KB",
          "pdf": "assets/files/physics/physics-28.pdf",
          "downloadName": "2007级《大学物理（II）》A卷及答案.pdf"
        },
        {
          "id": "physics-29",
          "title": "2008级《大学物理（II）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 377497,
          "size": "369 KB",
          "pdf": "assets/files/physics/physics-29.pdf",
          "downloadName": "2008级《大学物理（II）》A卷及答案.pdf"
        },
        {
          "id": "physics-30",
          "title": "2010级《大学物理（II）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 368489,
          "size": "360 KB",
          "pdf": "assets/files/physics/physics-30.pdf",
          "downloadName": "2010级《大学物理（II）》A卷及答案.pdf"
        },
        {
          "id": "physics-31",
          "title": "2011级《大学物理（II）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 364334,
          "size": "356 KB",
          "pdf": "assets/files/physics/physics-31.pdf",
          "downloadName": "2011级《大学物理（II）》A卷及答案.pdf"
        },
        {
          "id": "physics-32",
          "title": "2012级《大学物理（II）》A卷试卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 279113,
          "size": "273 KB",
          "pdf": "assets/files/physics/physics-32.pdf",
          "downloadName": "2012级《大学物理（II）》A卷试卷及解答.pdf"
        },
        {
          "id": "physics-10",
          "title": "2022-2023-1学期《大学物理III（二）》B卷（2021级）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 743578,
          "size": "726 KB",
          "pdf": "assets/files/physics/physics-10.pdf",
          "downloadName": "2022-2023-1学期《大学物理III（二）》B卷（2021级）及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-10.doc",
              "name": "2022-2023-1学期《大学物理III（二）》B卷（2021级）.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-08.doc",
              "name": "2021级大学物理（二）期末试卷B卷答案及评分标准.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "physics-11",
          "title": "2023-2024-1学期《大学物理III（二）》A卷（2022级）及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 832910,
          "size": "813 KB",
          "pdf": "assets/files/physics/physics-11.pdf",
          "downloadName": "2023-2024-1学期《大学物理III（二）》A卷（2022级）及答案.pdf",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-11.doc",
              "name": "2023-2024-1学期《大学物理III（二）》A卷（2022级）.doc",
              "kind": "原卷"
            },
            {
              "label": "DOC",
              "href": "assets/files/physics/originals/physics-09.doc",
              "name": "2022级大学物理（二）期末试卷A卷答案及评分标准.doc",
              "kind": "答案"
            }
          ]
        },
        {
          "id": "physics-33",
          "title": "2024年大学物理（二）英文试卷（回忆版）",
          "badge": "回忆卷",
          "cats": [
            "recall"
          ],
          "bytes": 1682539,
          "size": "1.6 MB",
          "pdf": "assets/files/physics/physics-33.pdf",
          "downloadName": "2024年大学物理（II）英文试卷（回忆版）.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/physics/originals/physics-33.docx",
              "name": "2024大物II英文试卷（回忆版）.docx",
              "kind": "回忆版"
            }
          ]
        },
        {
          "id": "physics-35",
          "title": "大学物理（二）期末复习纲要汇编（2007–2010）",
          "badge": "复习纲要",
          "cats": [
            "notes"
          ],
          "bytes": 293265,
          "size": "286 KB",
          "pdf": "assets/files/physics/physics-35.pdf",
          "downloadName": "大学物理（II）期末复习纲要汇编（2007–2010）.pdf"
        }
      ]
    },
    {
      "id": "math1",
      "no": "26",
      "name": "工科数学分析（一）",
      "short": "数学分析（一）",
      "en": "Engineering Mathematical Analysis I",
      "accent": "teal",
      "materials": [
        {
          "id": "math1-01",
          "title": "2020-2021-1学期《工科数学分析（一）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 347540,
          "size": "339 KB",
          "pdf": "assets/files/math1/math1-01.pdf",
          "downloadName": "2020-2021-1学期《工科数学分析（一）》A卷.pdf"
        },
        {
          "id": "math1-02",
          "title": "2021-2022-1学期《工科数学分析（一）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 502250,
          "size": "490 KB",
          "pdf": "assets/files/math1/math1-02.pdf",
          "downloadName": "2021-2022-1学期《工科数学分析（一）》A卷.pdf"
        },
        {
          "id": "math1-03",
          "title": "2021-2022-1学期《工科数学分析（一）》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 151116,
          "size": "148 KB",
          "pdf": "assets/files/math1/math1-03.pdf",
          "downloadName": "2021-2022-1学期《工科数学分析（一）》B卷.pdf"
        },
        {
          "id": "math1-04",
          "title": "2022-2023-1学期《工科数学分析（一）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 135791,
          "size": "133 KB",
          "pdf": "assets/files/math1/math1-04.pdf",
          "downloadName": "2022-2023-1学期《工科数学分析（一）》A卷.pdf"
        },
        {
          "id": "math1-05",
          "title": "2022-2023-1学期《工科数学分析（一）》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 133143,
          "size": "130 KB",
          "pdf": "assets/files/math1/math1-05.pdf",
          "downloadName": "2022-2023-1学期《工科数学分析（一）》B卷.pdf"
        },
        {
          "id": "math1-06",
          "title": "2016-2017-1学期《工科数学分析（一）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/math1/math1-06.pdf",
          "downloadName": "2016-2017-1学期《工科数学分析（一）》A卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/math1/originals/math1-06.doc",
              "name": "2016级软件工科数学分析上 期末考试题(A卷).doc",
              "kind": "原卷"
            }
          ],
          "bytes": 294488,
          "size": "288 KB"
        },
        {
          "id": "math1-07",
          "title": "2016-2017-1学期《工科数学分析（一）》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/math1/math1-07.pdf",
          "downloadName": "2016-2017-1学期《工科数学分析（一）》B卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/math1/originals/math1-07.doc",
              "name": "2016级软件工科数学分析上 期末考试题(B卷).doc",
              "kind": "原卷"
            }
          ],
          "bytes": 281609,
          "size": "275 KB"
        },
        {
          "id": "math1-08",
          "title": "2017-2018-1学期《工科数学分析（一）》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "pdf": "assets/files/math1/math1-08.pdf",
          "downloadName": "2017-2018-1学期《工科数学分析（一）》A卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/math1/originals/math1-08.doc",
              "name": "2017级软件工科数学分析上 期末考试题(A卷).doc",
              "kind": "原卷"
            }
          ],
          "bytes": 311336,
          "size": "304 KB"
        }
      ],
      "keywords": [
        "极限",
        "导数",
        "中值定理",
        "不定积分",
        "定积分",
        "级数",
        "多元微分"
      ],
      "extras": [
        {
          "label": "一高数 · 高等数学（上）期末救急",
          "note": "2 小时梳理重要公式与结论",
          "url": "https://www.bilibili.com/video/BV16tBgBtEQJ/"
        }
      ]
    },
    {
      "id": "math2",
      "no": "27",
      "name": "工科数学分析（二）",
      "short": "数学分析（二）",
      "en": "Engineering Mathematical Analysis II",
      "accent": "cyan",
      "materials": [
        {
          "id": "math2-01",
          "title": "2020-2021-2学期《工科数学分析（二）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 12693740,
          "size": "12 MB",
          "pdf": "assets/files/math2/math2-01.pdf",
          "downloadName": "2020-2021-2学期《工科数学分析（二）》A卷及答案.pdf"
        },
        {
          "id": "math2-02",
          "title": "2020-2021-2学期《工科数学分析（二）》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 5925125,
          "size": "5.7 MB",
          "pdf": "assets/files/math2/math2-02.pdf",
          "downloadName": "2020-2021-2学期《工科数学分析（二）》B卷及答案.pdf"
        },
        {
          "id": "math2-03",
          "title": "2021-2022-2学期《工科数学分析（二）》A卷答案",
          "badge": "参考答案",
          "cats": [
            "answers"
          ],
          "bytes": 318439,
          "size": "311 KB",
          "pdf": "assets/files/math2/math2-03.pdf",
          "downloadName": "2021-2022-2学期《工科数学分析（二）》A卷答案.pdf"
        },
        {
          "id": "math2-04",
          "title": "2022-2023-2学期《工科数学分析（二）》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2408704,
          "size": "2.3 MB",
          "pdf": "assets/files/math2/math2-04.pdf",
          "downloadName": "2022-2023-2学期《工科数学分析（二）》A卷及答案.pdf"
        },
        {
          "id": "math2-05",
          "title": "2022-2023-2学期《工科数学分析（二）》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 3456275,
          "size": "3.3 MB",
          "pdf": "assets/files/math2/math2-05.pdf",
          "downloadName": "2022-2023-2学期《工科数学分析（二）》B卷及答案.pdf"
        },
        {
          "id": "math2-06",
          "title": "2024级工科数学分析（二）期末考试题-部分解答",
          "badge": "部分解答",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 167305,
          "size": "163 KB",
          "pdf": "assets/files/math2/math2-06.pdf",
          "downloadName": "2024级工科数学分析（二）期末考试题-部分解答.pdf"
        }
      ],
      "keywords": [
        "重积分",
        "曲线积分",
        "曲面积分",
        "格林公式",
        "高斯公式",
        "傅里叶级数",
        "微分方程"
      ],
      "extras": [
        {
          "label": "大熊老师 · 三重积分的计算方法",
          "note": "总结三种坐标形式",
          "url": "https://www.bilibili.com/video/BV1F44y1z7zH/"
        }
      ]
    },
    {
      "id": "linalg",
      "no": "28",
      "name": "线性代数与解析几何",
      "short": "线性代数",
      "en": "Linear Algebra & Analytic Geometry",
      "accent": "pine",
      "materials": [
        {
          "id": "linalg-01",
          "title": "2016-2017-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 1067895,
          "size": "1043 KB",
          "pdf": "assets/files/linalg/linalg-01.pdf",
          "downloadName": "2016-2017-1学期《线性代数与解析几何》A卷及答案.pdf"
        },
        {
          "id": "linalg-03",
          "title": "2017-2018-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 1202599,
          "size": "1174 KB",
          "pdf": "assets/files/linalg/linalg-03.pdf",
          "downloadName": "2017-2018-1学期《线性代数与解析几何》A卷及答案.pdf"
        },
        {
          "id": "linalg-05",
          "title": "2018-2019-1学期《线性代数与解析几何》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 581343,
          "size": "568 KB",
          "pdf": "assets/files/linalg/linalg-05.pdf",
          "downloadName": "2018-2019-1学期《线性代数与解析几何》B卷及答案.pdf"
        },
        {
          "id": "linalg-07",
          "title": "2019-2020-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 5767538,
          "size": "5632 KB",
          "pdf": "assets/files/linalg/linalg-07.pdf",
          "downloadName": "2019-2020-1学期《线性代数与解析几何》A卷及答案.pdf"
        },
        {
          "id": "linalg-09",
          "title": "2020-2021-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 3781695,
          "size": "3693 KB",
          "pdf": "assets/files/linalg/linalg-09.pdf",
          "downloadName": "2020-2021-1学期《线性代数与解析几何》A卷及答案.pdf"
        },
        {
          "id": "linalg-11",
          "title": "2020-2021-1学期《线性代数与解析几何》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 3477615,
          "size": "3396 KB",
          "pdf": "assets/files/linalg/linalg-11.pdf",
          "downloadName": "2020-2021-1学期《线性代数与解析几何》B卷及答案.pdf"
        },
        {
          "id": "linalg-13",
          "title": "2021-2022-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2374561,
          "size": "2319 KB",
          "pdf": "assets/files/linalg/linalg-13.pdf",
          "downloadName": "2021-2022-1学期《线性代数与解析几何》A卷及答案.pdf"
        },
        {
          "id": "linalg-15",
          "title": "2021-2022-1学期《线性代数与解析几何》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2300313,
          "size": "2246 KB",
          "pdf": "assets/files/linalg/linalg-15.pdf",
          "downloadName": "2021-2022-1学期《线性代数与解析几何》B卷及答案.pdf"
        },
        {
          "id": "linalg-17",
          "title": "2022-2023-1学期《线性代数与解析几何》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 13181019,
          "size": "12872 KB",
          "pdf": "assets/files/linalg/linalg-17.pdf",
          "downloadName": "2022-2023-1学期《线性代数与解析几何》A卷及答案.pdf"
        }
      ],
      "keywords": [
        "行列式",
        "矩阵",
        "向量组",
        "线性方程组",
        "特征值",
        "二次型",
        "正交变换",
        "解析几何"
      ],
      "extras": [
        {
          "label": "一高数 · 线性代数期末串讲",
          "note": "1 小时考点公式整理 + 应试技巧",
          "url": "https://www.bilibili.com/video/BV1hD421M7o1/"
        }
      ]
    },
    {
      "id": "prob",
      "no": "29",
      "name": "概率论与数理统计",
      "short": "概率论",
      "en": "Probability & Statistics",
      "accent": "lime",
      "materials": [
        {
          "id": "prob-10",
          "title": "2003年6月《概率论与数理统计》试卷一及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 393055,
          "size": "384 KB",
          "pdf": "assets/files/prob/prob-10.pdf",
          "downloadName": "2003年6月《概率论与数理统计》试卷一及答案.pdf"
        },
        {
          "id": "prob-11",
          "title": "2003年6月《概率论与数理统计》试卷二及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 399658,
          "size": "390 KB",
          "pdf": "assets/files/prob/prob-11.pdf",
          "downloadName": "2003年6月《概率论与数理统计》试卷二及答案.pdf"
        },
        {
          "id": "prob-12",
          "title": "2003年6月《概率论与数理统计》试卷三及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 358039,
          "size": "350 KB",
          "pdf": "assets/files/prob/prob-12.pdf",
          "downloadName": "2003年6月《概率论与数理统计》试卷三及答案.pdf"
        },
        {
          "id": "prob-13",
          "title": "2003年6月《概率论与数理统计》试卷四及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 359759,
          "size": "351 KB",
          "pdf": "assets/files/prob/prob-13.pdf",
          "downloadName": "2003年6月《概率论与数理统计》试卷四及答案.pdf"
        },
        {
          "id": "prob-14",
          "title": "2004级《概率论》2学分试卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 133948,
          "size": "131 KB",
          "pdf": "assets/files/prob/prob-14.pdf",
          "downloadName": "2004级《概率论》2学分试卷.pdf"
        },
        {
          "id": "prob-15",
          "title": "2004级《概率论与数理统计》3学分A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 137391,
          "size": "134 KB",
          "pdf": "assets/files/prob/prob-15.pdf",
          "downloadName": "2004级《概率论与数理统计》3学分A卷.pdf"
        },
        {
          "id": "prob-16",
          "title": "2005级《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 303722,
          "size": "297 KB",
          "pdf": "assets/files/prob/prob-16.pdf",
          "downloadName": "2005级《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-17",
          "title": "2005级《概率论与数理统计》2学分试卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 243240,
          "size": "238 KB",
          "pdf": "assets/files/prob/prob-17.pdf",
          "downloadName": "2005级《概率论与数理统计》2学分试卷及答案.pdf"
        },
        {
          "id": "prob-18",
          "title": "2006级《概率论与数理统计》2学分试题",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 75421,
          "size": "74 KB",
          "pdf": "assets/files/prob/prob-18.pdf",
          "downloadName": "2006级《概率论与数理统计》2学分试题.pdf"
        },
        {
          "id": "prob-19",
          "title": "2008年1月《概率论与数理统计》2学分A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 248992,
          "size": "243 KB",
          "pdf": "assets/files/prob/prob-19.pdf",
          "downloadName": "2008年1月《概率论与数理统计》2学分A卷及答案.pdf"
        },
        {
          "id": "prob-20",
          "title": "2008年1月《概率论与数理统计》3学分A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 348460,
          "size": "340 KB",
          "pdf": "assets/files/prob/prob-20.pdf",
          "downloadName": "2008年1月《概率论与数理统计》3学分A卷及答案.pdf"
        },
        {
          "id": "prob-21",
          "title": "2008年1月《概率论与数理统计》3学分C卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 182867,
          "size": "179 KB",
          "pdf": "assets/files/prob/prob-21.pdf",
          "downloadName": "2008年1月《概率论与数理统计》3学分C卷.pdf"
        },
        {
          "id": "prob-22",
          "title": "2007–2010年《概率论与数理统计》试卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 488914,
          "size": "477 KB",
          "pdf": "assets/files/prob/prob-22.pdf",
          "downloadName": "2007–2010年《概率论与数理统计》试卷及答案.pdf"
        },
        {
          "id": "prob-23",
          "title": "2009年7月《概率论与数理统计》3学分A卷及解答",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 184784,
          "size": "180 KB",
          "pdf": "assets/files/prob/prob-23.pdf",
          "downloadName": "2009年7月《概率论与数理统计》3学分A卷及解答.pdf"
        },
        {
          "id": "prob-24",
          "title": "2009级《概率论与数理统计》2学分B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 167074,
          "size": "163 KB",
          "pdf": "assets/files/prob/prob-24.pdf",
          "downloadName": "2009级《概率论与数理统计》2学分B卷.pdf"
        },
        {
          "id": "prob-25",
          "title": "2009级《概率论与数理统计》3学分A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 174176,
          "size": "170 KB",
          "pdf": "assets/files/prob/prob-25.pdf",
          "downloadName": "2009级《概率论与数理统计》3学分A卷.pdf"
        },
        {
          "id": "prob-26",
          "title": "2009级《概率论与数理统计》3学分B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 173902,
          "size": "170 KB",
          "pdf": "assets/files/prob/prob-26.pdf",
          "downloadName": "2009级《概率论与数理统计》3学分B卷.pdf"
        },
        {
          "id": "prob-27",
          "title": "2009级《概率论与数理统计》4学分A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 171166,
          "size": "167 KB",
          "pdf": "assets/files/prob/prob-27.pdf",
          "downloadName": "2009级《概率论与数理统计》4学分A卷.pdf"
        },
        {
          "id": "prob-28",
          "title": "2009级《概率论与数理统计》4学分B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 170910,
          "size": "167 KB",
          "pdf": "assets/files/prob/prob-28.pdf",
          "downloadName": "2009级《概率论与数理统计》4学分B卷.pdf"
        },
        {
          "id": "prob-29",
          "title": "2010级《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 331465,
          "size": "324 KB",
          "pdf": "assets/files/prob/prob-29.pdf",
          "downloadName": "2010级《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-30",
          "title": "2011级《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 381989,
          "size": "373 KB",
          "pdf": "assets/files/prob/prob-30.pdf",
          "downloadName": "2011级《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-31",
          "title": "2012级《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 216909,
          "size": "212 KB",
          "pdf": "assets/files/prob/prob-31.pdf",
          "downloadName": "2012级《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-32",
          "title": "2012级《概率论与数理统计》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 214450,
          "size": "209 KB",
          "pdf": "assets/files/prob/prob-32.pdf",
          "downloadName": "2012级《概率论与数理统计》B卷及答案.pdf"
        },
        {
          "id": "prob-33",
          "title": "2012-2013-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2125801,
          "size": "2.0 MB",
          "pdf": "assets/files/prob/prob-33.pdf",
          "downloadName": "2012-2013-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-34",
          "title": "2014年春《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 596281,
          "size": "582 KB",
          "pdf": "assets/files/prob/prob-34.pdf",
          "downloadName": "2014年春《概率论与数理统计》A卷及答案.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/prob/originals/prob-34.docx",
              "name": "2014春A卷及答案.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "prob-35",
          "title": "2014年《概率论与数理统计》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 2575479,
          "size": "2.5 MB",
          "pdf": "assets/files/prob/prob-35.pdf",
          "downloadName": "2014年《概率论与数理统计》B卷及答案.pdf"
        },
        {
          "id": "prob-01",
          "title": "2015《概率论与数理统计》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 347235,
          "size": "339 KB",
          "pdf": "assets/files/prob/prob-01.pdf",
          "downloadName": "2015《概率论与数理统计》A卷.pdf"
        },
        {
          "id": "prob-36",
          "title": "2014-2015-2学期《概率论与数理统计》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 330216,
          "size": "322 KB",
          "pdf": "assets/files/prob/prob-36.pdf",
          "downloadName": "2014-2015-2学期《概率论与数理统计》B卷.pdf",
          "convertedFrom": "DOC",
          "originals": [
            {
              "label": "DOC",
              "href": "assets/files/prob/originals/prob-36.doc",
              "name": "2014-2015-2学期 概率论与数理统计 B卷.doc",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "prob-02",
          "title": "2015-2016-2学期《概率论与数理统计》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 447065,
          "size": "437 KB",
          "pdf": "assets/files/prob/prob-02.pdf",
          "downloadName": "2015-2016-2学期《概率论与数理统计》A卷.pdf"
        },
        {
          "id": "prob-37",
          "title": "2015-2016-2学期《概率论与数理统计》B卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 460795,
          "size": "450 KB",
          "pdf": "assets/files/prob/prob-37.pdf",
          "downloadName": "2015-2016-2学期《概率论与数理统计》B卷.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/prob/originals/prob-37.docx",
              "name": "2015-2016-2学期 概率论与数理统计 B卷.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "prob-03",
          "title": "2016-2017-2学期《概率论与数理统计》A卷",
          "badge": "往年试卷",
          "cats": [
            "exam"
          ],
          "bytes": 364544,
          "size": "356 KB",
          "pdf": "assets/files/prob/prob-03.pdf",
          "downloadName": "2016-2017-2学期《概率论与数理统计》A卷.pdf"
        },
        {
          "id": "prob-04",
          "title": "2017-2018-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 300105,
          "size": "293 KB",
          "pdf": "assets/files/prob/prob-04.pdf",
          "downloadName": "2017-2018-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-05",
          "title": "2018-2019-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 357590,
          "size": "349 KB",
          "pdf": "assets/files/prob/prob-05.pdf",
          "downloadName": "2018-2019-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-38",
          "title": "2018-2019-2学期《概率论与数理统计》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 591731,
          "size": "578 KB",
          "pdf": "assets/files/prob/prob-38.pdf",
          "downloadName": "2018-2019-2学期《概率论与数理统计》B卷及答案.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/prob/originals/prob-38.docx",
              "name": "2019期末B.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "prob-06",
          "title": "2019-2020-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 401550,
          "size": "392 KB",
          "pdf": "assets/files/prob/prob-06.pdf",
          "downloadName": "2019-2020-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-39",
          "title": "2019-2020-2学期《概率论与数理统计》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 232570,
          "size": "227 KB",
          "pdf": "assets/files/prob/prob-39.pdf",
          "downloadName": "2019-2020-2学期《概率论与数理统计》B卷及答案.pdf",
          "convertedFrom": "DOCX",
          "originals": [
            {
              "label": "DOCX",
              "href": "assets/files/prob/originals/prob-39.docx",
              "name": "2020概率论与数理统计B卷 试题（附答案）.docx",
              "kind": "原卷"
            }
          ]
        },
        {
          "id": "prob-07",
          "title": "2020-2021-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 1284926,
          "size": "1.2 MB",
          "pdf": "assets/files/prob/prob-07.pdf",
          "downloadName": "2020-2021-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-40",
          "title": "2020-2021-2学期《概率论与数理统计》全英卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 438044,
          "size": "428 KB",
          "pdf": "assets/files/prob/prob-40.pdf",
          "downloadName": "2020-2021-2学期《概率论与数理统计》全英卷及答案.pdf"
        },
        {
          "id": "prob-08",
          "title": "2021-2022-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 414729,
          "size": "405 KB",
          "pdf": "assets/files/prob/prob-08.pdf",
          "downloadName": "2021-2022-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-41",
          "title": "2021-2022-2学期《概率论与数理统计》B卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 747448,
          "size": "730 KB",
          "pdf": "assets/files/prob/prob-41.pdf",
          "downloadName": "2021-2022-2学期《概率论与数理统计》B卷及答案.pdf"
        },
        {
          "id": "prob-09",
          "title": "2022-2023-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 583680,
          "size": "570 KB",
          "pdf": "assets/files/prob/prob-09.pdf",
          "downloadName": "2022-2023-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-42",
          "title": "2023-2024-2学期《概率论与数理统计》A卷及答案",
          "badge": "试卷 + 答案",
          "cats": [
            "exam",
            "answers"
          ],
          "bytes": 656551,
          "size": "641 KB",
          "pdf": "assets/files/prob/prob-42.pdf",
          "downloadName": "2023-2024-2学期《概率论与数理统计》A卷及答案.pdf"
        },
        {
          "id": "prob-43",
          "title": "《概率论与数理统计》模拟试题（含答案）",
          "badge": "模拟题",
          "cats": [
            "review"
          ],
          "bytes": 1545002,
          "size": "1.5 MB",
          "pdf": "assets/files/prob/prob-43.pdf",
          "downloadName": "《概率论与数理统计》模拟试题（含答案）.pdf"
        },
        {
          "id": "prob-44",
          "title": "《概率论与数理统计》期末复习题库",
          "badge": "复习题",
          "cats": [
            "review"
          ],
          "bytes": 9444656,
          "size": "9.0 MB",
          "pdf": "assets/files/prob/prob-44.pdf",
          "downloadName": "《概率论与数理统计》期末复习题库.pdf"
        }
      ],
      "keywords": [
        "随机变量",
        "分布函数",
        "期望方差",
        "大数定律",
        "中心极限定理",
        "抽样分布",
        "参数估计",
        "假设检验"
      ],
      "extras": [
        {
          "label": "一高数 · 概率论期末突击",
          "note": "4 小时考点公式梳理 + 押题",
          "url": "https://www.bilibili.com/video/BV1N8BbY8E15/"
        }
      ]
    }
  ]
};
