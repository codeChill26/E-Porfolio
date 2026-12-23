import type { PortfolioTrackData } from '../../types/portfolio';

export const STRATEGIC_MARKETER_TRACK: PortfolioTrackData = {
  id: 'strategic-marketer',
  pageTitle: ['Phil Huynh — Business, Technology & People', 'Phil Huynh — Kinh doanh, công nghệ và con người'],
  role: ['Business, technology & people', 'Kinh doanh, công nghệ và con người'],
  hero: {
    greeting: ["Hello, I'm", 'Xin chào, tôi là'],
    portraitAlt: ['Portrait of Phil Huynh', 'Ảnh chân dung Phil Huynh'],
    descriptionLead: [
      'What makes someone trust a new product?',
      'Điều gì khiến bạn tin một sản phẩm mới?',
    ],
    descriptionBody: [
      'I studied software engineering. Now I explore that question through marketing, business development and building TISOBI.',
      'Từ nền tảng kỹ thuật phần mềm, mình tìm câu trả lời qua marketing, phát triển kinh doanh và hành trình xây dựng TISOBI.',
    ],
    exploreProjects: ['Explore my work', 'Khám phá dự án'],
    focusTitle: ['Focus areas', 'Trọng tâm'],
    focusItems: [
      ['Marketing', 'Marketing'],
      ['Research', 'Nghiên cứu'],
      ['Startups', 'Khởi nghiệp'],
    ],
    location: ['Based in Vietnam', 'Việt Nam'],
    scrollExplore: ['Scroll to explore', 'Cuộn để khám phá'],
  },
  about: {
    eyebrow: ['My story', 'Chuyện của mình'],
    heading: ['How I found marketing through code.', 'Từ viết code đến làm marketing.'],
    paragraphs: [
      [
        'I studied software engineering at FPT University. Working on SnapOn taught me that even a simple marketplace depends on a hard question. Would you trust a stranger to take on a small job?',
        'Mình học Kỹ thuật phần mềm ở Đại học FPT. Khi làm SnapOn, mình gặp một câu hỏi khó hơn chuyện viết code. Liệu bạn có tin một người lạ đủ để giao cho họ một việc nhỏ?',
      ],
      [
        'SnapOn closed after five months. I took that question about trust with me to TISOBI, where I now explore which tasks businesses feel comfortable handing over to AI.',
        'SnapOn dừng lại sau năm tháng. Giờ đây, khi xây dựng TISOBI, mình vẫn nghĩ về niềm tin. Lần này, mình muốn biết doanh nghiệp sẵn lòng giao việc gì cho AI.',
      ],
    ],
    quote: [
      'What would make you comfortable trying this?',
      'Điều gì khiến bạn yên tâm dùng thử?',
    ],
    facts: [
      {
        label: ['Core focus', 'Trọng tâm chuyên môn'],
        value: [
          'Customer discovery, market positioning & value proposition',
          'Nghiên cứu khách hàng, định vị thị trường & tuyên ngôn giá trị',
        ],
      },
      {
        label: ['Current venture', 'Dự án đang phát triển'],
        value: ['TISOBI', 'TISOBI'],
      },
      {
        label: ['Academic background', 'Nền tảng học vấn'],
        value: ['Software Engineering, FPT University', 'Kỹ thuật phần mềm, Đại học FPT'],
      },
      {
        label: ['Based in', 'Nơi làm việc'],
        value: ['Vietnam', 'Việt Nam'],
      },
    ],
  },
  expertiseSection: {
    eyebrow: ['Behind the scenes', 'Hậu trường'],
    heading: ['How I contribute.', 'Mình có thể đóng góp gì?'],
    items: [
      {
        id: 'customer-discovery',
        title: ['Customer Discovery & Needs Analysis', 'Nghiên cứu khách hàng & phân tích nhu cầu'],
        state: ['Venture experience · Ongoing practice', 'Kinh nghiệm khởi nghiệp · Thực hành liên tục'],
        copy: [
          'At TISOBI, I identify target business segments, assess their day-to-day workflows, and uncover real buyer pain points before proposing any solution.',
          'Tại TISOBI, mình xác định nhóm khách hàng mục tiêu, đánh giá quy trình vận hành thực tế và tìm đúng nút thắt trước khi đề xuất giải pháp.',
        ],
        tags: [
          ['Target profiling', 'Customer discovery', 'Needs analysis', 'Buyer behavior'],
          ['Chân dung khách hàng', 'Khảo sát nhu cầu', 'Phân tích vấn đề', 'Hành vi người mua'],
        ],
      },
      {
        id: 'positioning-value',
        title: ['Positioning & Value Proposition Design', 'Định vị & thiết kế tuyên ngôn giá trị'],
        state: ['Venture & project experience', 'Kinh nghiệm dự án & khởi nghiệp'],
        copy: [
          'I write B2B proposals that explain which tasks AI can automate and how the workflow would change.',
          'Chuyển hóa năng lực công nghệ phức tạp thành lợi ích kinh doanh dễ hiểu và các đề xuất B2B rõ giá trị cho người ra quyết định.',
        ],
        tags: [
          ['Value proposition', 'Messaging', 'Solution framing', 'B2B proposals'],
          ['Tuyên ngôn giá trị', 'Thông điệp', 'Đóng gói giải pháp', 'Đề xuất B2B'],
        ],
      },
      {
        id: 'market-validation',
        title: ['Product & Market Validation', 'Kiểm chứng sản phẩm & thị trường'],
        state: ['Startup & service design lessons', 'Bài học từ startup & dự án dịch vụ'],
        copy: [
          'First-hand lessons from SnapOn (5-month marketplace startup) and HC-Robot hospitality workflows on demand validation, user trust, and adoption barriers.',
          'Trải nghiệm trực tiếp từ SnapOn (startup 5 tháng) và bối cảnh dịch vụ khách sạn của HC-Robot về kiểm chứng nhu cầu, niềm tin người dùng và rào cản sử dụng.',
        ],
        tags: [
          ['Market validation', 'Product-market fit', 'Service touchpoints', 'Adoption analysis'],
          ['Kiểm chứng thị trường', 'Phù hợp sản phẩm', 'Điểm chạm dịch vụ', 'Phân tích tiếp nhận'],
        ],
      },
      {
        id: 'ai-marketing-ops',
        title: ['AI-Enabled Marketing Operations', 'Vận hành Marketing ứng dụng AI'],
        state: ['Ongoing learning · Technical edge', 'Đang phát triển · Lợi thế kỹ thuật'],
        copy: [
          'Using practical fluency in AI agents and workflow automation to streamline market research, lead handling, and repeatable growth processes.',
          'Tận dụng lợi thế am hiểu AI Agent và tự động hóa để tối ưu quy trình nghiên cứu thị trường, xử lý khách hàng tiềm năng và vận hành marketing.',
        ],
        tags: [
          ['Marketing workflows', 'AI research', 'Automation literacy', 'Process design'],
          ['Quy trình marketing', 'Nghiên cứu bằng AI', 'Hiểu tự động hóa', 'Thiết kế vận hành'],
        ],
      },
    ],
  },
  projectsSection: {
    eyebrow: ['Selected work', 'Chuyện dự án'],
    heading: ['Three projects, three questions.', 'Ba dự án, ba câu hỏi.'],
    intro: [
      'Each story starts with a customer question and follows the decisions I made along the way.',
      'Mỗi câu chuyện kể về một câu hỏi của mình khi tìm hiểu khách hàng, những quyết định và bài học sau đó.',
    ],
    items: [
      {
        slug: 'tisobi',
        name: 'TISOBI',
        category: ['B2B Strategy / AI Positioning', 'Chiến lược B2B / Định vị giải pháp'],
        role: ['Founder & Strategist', 'Nhà sáng lập · Phụ trách chiến lược'],
        title: [
          'TISOBI — Shaping Positioning for B2B AI & Automation',
          'TISOBI — Định vị giải pháp AI & Tự động hóa cho doanh nghiệp',
        ],
        mark: 'M24 4 44 15v19L24 45 4 34V15Z M4 15l20 11 20-11M24 26v19M14 10l20 11v10',
        summary: [
          'Which business tasks are worth automating with AI?',
          'Doanh nghiệp nên dùng AI để tự động hóa công việc nào?',
        ],
        sections: [
          {
            title: ['Market problem', 'Bài toán thị trường'],
            copy: [
              'Many businesses hear about AI and automation but struggle to see where those tools solve concrete operational bottlenecks.',
              'Nhiều doanh nghiệp quan tâm tới AI và tự động hóa nhưng chưa rõ công cụ đó giải quyết được điểm nghẽn cụ thể nào trong vận hành.',
            ],
          },
          {
            title: ['Target customer discovery', 'Khảo sát khách hàng mục tiêu'],
            copy: [
              'I identify prospective business profiles, examine their existing workflows, and isolate high-friction tasks worth addressing first.',
              'Mình xác định chân dung doanh nghiệp mục tiêu, phân tích quy trình hiện tại và chọn ra những khâu tốn nguồn lực nhất.',
            ],
          },
          {
            title: ['Positioning & offer design', 'Định vị & đóng gói dịch vụ'],
            copy: [
              'Instead of pitching raw technology, TISOBI frames proposals around clear workflow improvements and practical business outcomes.',
              'Thay vì bán công nghệ thuần túy, TISOBI định vị đề xuất xoay quanh việc cải thiện quy trình và hiệu quả vận hành cụ thể.',
            ],
          },
          {
            title: ['Current stage', 'Tiến độ hiện tại'],
            copy: [
              'Currently in development: conducting customer discovery, refining service positioning, and validating proposal messaging.',
              'Dự án đang ở giai đoạn phát triển: tiếp tục khảo sát khách hàng, tinh chỉnh định vị và hoàn thiện thông điệp dịch vụ.',
            ],
          },
        ],
      },
      {
        slug: 'snapon',
        name: 'SnapOn',
        category: ['Marketplace / Market Validation', 'Startup / Kiểm chứng thị trường'],
        role: ['Product & full-stack development', 'Phát triển sản phẩm và lập trình full-stack'],
        title: [
          'SnapOn — Market Validation Lessons from a Service Marketplace',
          'SnapOn — Bài học thị trường từ nền tảng kết nối việc nhỏ',
        ],
        mark: 'M5 9h15v14H5z M28 26h15v14H28z M20 16h14v10m-6 7H14V23 M10 16h5m18 17h5',
        summary: [
          'What did five months of running a local task marketplace teach us about demand?',
          'Sau 5 tháng vận hành nền tảng việc nhỏ, mình hiểu gì về nhu cầu thị trường?',
        ],
        sections: [
          {
            title: ['Customer need', 'Nhu cầu khách hàng'],
            copy: [
              'People with small everyday tasks needed a fast, trustworthy way to match with someone ready to help.',
              'Người có việc nhỏ hằng ngày cần tìm nhanh được người đáng tin cậy để nhận làm.',
            ],
          },
          {
            title: ['Value proposition', 'Giá trị cốt lõi'],
            copy: [
              'SnapOn aimed to lower friction between posting a small job and getting reliable local fulfillment.',
              'SnapOn hướng tới giảm rào cản kết nối giữa người cần giúp việc và người sẵn sàng nhận việc.',
            ],
          },
          {
            title: ['Strategic takeaways', 'Bài học chiến lược'],
            copy: [
              'Building a two-sided marketplace requires early validation of supply-demand liquidity, user trust, and team alignment before scaling features.',
              'Mô hình sàn hai chiều đòi hỏi kiểm chứng sớm thanh khoản cung-cầu, niềm tin người dùng và sự đồng bộ đội ngũ trước khi mở rộng tính năng.',
            ],
          },
          {
            title: ['Outcome', 'Kết quả'],
            copy: [
              'The startup ended after five months due to team and market challenges—instilling a strict customer-first validation discipline.',
              'Startup dừng sau 5 tháng vì thách thức về đội ngũ và thị trường—hình thành tư duy kiểm chứng khách hàng chặt chẽ trước khi đầu tư xây dựng.',
            ],
          },
        ],
      },
      {
        slug: 'hc-robot',
        name: 'HC-Robot Concierge',
        category: ['Service Experience / Hospitality', 'Trải nghiệm dịch vụ / Khách sạn'],
        role: ['Conversational AI & UX', 'AI hội thoại và trải nghiệm người dùng'],
        title: [
          'HC-Robot — Designing Hospitality Touchpoints Around Guest Needs',
          'HC-Robot — Thiết kế điểm chạm dịch vụ lễ tân quanh nhu cầu khách hàng',
        ],
        mark: 'M8 10h32v27H8z M16 21h3m10 0h3m-14 8h12 M24 10V4m-5 39h10 M4 19v10m40-10v10',
        summary: [
          'How can a concierge robot help guests in a hotel lobby?',
          'Robot lễ tân có thể hỗ trợ khách tại sảnh khách sạn ra sao?',
        ],
        sections: [
          {
            title: ['Service context', 'Bối cảnh dịch vụ'],
            copy: [
              'Hotel lobby staff balance welcoming guests with multiple operational tasks, creating friction during peak check-in periods.',
              'Nhân viên sảnh khách sạn vừa tiếp đón khách vừa xử lý nhiều đầu việc vận hành, dễ quá tải vào giờ cao điểm.',
            ],
          },
          {
            title: ['Customer touchpoint fit', 'Điểm chạm khách hàng'],
            copy: [
              'Explored how conversational AI lets guests ask natural questions and get immediate lobby guidance without friction.',
              'Tìm hiểu cách AI hội thoại giúp khách lưu trú hỏi đáp tự nhiên và nhận chỉ dẫn tức thì tại sảnh.',
            ],
          },
          {
            title: ['Value to operations', 'Giá trị cho vận hành'],
            copy: [
              'Framed the robot as an assistant handling repetitive lobby workflows so staff can focus on high-empathy service moments.',
              'Định vị robot như trợ lý xử lý các luồng hỏi đáp lặp lại để nhân sự tập trung vào dịch vụ đòi hỏi sự tinh tế của con người.',
            ],
          },
          {
            title: ['Project scope', 'Phạm vi dự án'],
            copy: [
              'Developed as a student project validating practical service interactions in a hospitality scenario.',
              'Thực hiện trong khuôn khổ đồ án sinh viên nhằm kiểm chứng trải nghiệm tương tác dịch vụ.',
            ],
          },
        ],
      },
    ],
  },
  experienceSection: {
    eyebrow: ['Experience', 'Kinh nghiệm'],
    heading: ['My background.', 'Những trải nghiệm của mình.'],
    items: [
      {
        id: 'tisobi',
        organization: ['TISOBI', 'TISOBI'],
        title: ['Founder & Strategist', 'Nhà sáng lập · Phụ trách chiến lược'],
        copy: [
          'Identifying target customers, assessing workflow needs, and shaping positioning and proposals for an AI & automation venture in development.',
          'Xác định khách hàng mục tiêu, khảo sát nhu cầu quy trình và xây dựng định vị, đề xuất giải pháp cho dự án đang phát triển.',
        ],
      },
      {
        id: 'snapon',
        organization: ['SnapOn', 'SnapOn'],
        title: ['Product & Platform Contributor', 'Phát triển sản phẩm'],
        copy: [
          'Built and tested a peer-to-peer service marketplace over five months, gaining direct lessons in market demand and startup challenges.',
          'Tham gia phát triển nền tảng kết nối việc nhỏ trong 5 tháng, rút ra bài học thực tế về nhu cầu thị trường và vận hành startup.',
        ],
      },
      {
        id: 'hc-robot',
        organization: ['HC-Robot Concierge', 'HC-Robot Concierge'],
        title: ['Conversational Experience Contributor', 'Phát triển trải nghiệm hội thoại'],
        copy: [
          'Designed conversational interactions and service workflows tailored to hotel guest inquiries and lobby operations.',
          'Thiết kế luồng hội thoại và quy trình phục vụ xoay quanh nhu cầu hỏi đáp của khách tại sảnh khách sạn.',
        ],
      },
      {
        id: 'fpt',
        organization: ['FPT University', 'Đại học FPT'],
        title: ['Software Engineering', 'Kỹ thuật phần mềm'],
        copy: [
          'Developing analytical structure, product literacy, and cross-functional fluency alongside ongoing study in marketing.',
          'Xây dựng tư duy hệ thống, am hiểu sản phẩm và khả năng phối hợp liên phòng ban song song với việc học marketing.',
        ],
      },
    ],
  },
  approachSection: {
    eyebrow: ['How I think', 'Góc nhìn'],
    heading: ['Five questions I keep asking.', 'Năm câu hỏi mình hay đặt ra.'],
    steps: [
      {
        id: 'research',
        title: ['Research', 'Nghiên cứu'],
        copy: ['Study target buyers, context, and alternatives.', 'Tìm hiểu khách hàng mục tiêu, bối cảnh và lựa chọn thay thế.'],
        question: ['Who is the real buyer?', 'Người mua thực sự là ai?'],
        iconPath: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35',
      },
      {
        id: 'diagnose',
        title: ['Diagnose', 'Chẩn đoán'],
        copy: ['Locate pain points, friction, and unmet needs.', 'Xác định nỗi đau, rào cản và nhu cầu chưa được giải quyết.'],
        question: ['What blocks adoption today?', 'Điều gì đang cản trở họ hành động?'],
        iconPath: 'M4 19h16M6 15l4-5 4 3 5-7',
      },
      {
        id: 'position',
        title: ['Position', 'Định vị'],
        copy: ['Craft sharp messaging and value framing.', 'Xây dựng thông điệp sắc nét và tuyên ngôn giá trị.'],
        question: ['Why should they choose us now?', 'Vì sao họ nên chọn giải pháp này?'],
        iconPath: 'M12 3v18M3 12h18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
      },
      {
        id: 'launch',
        title: ['Launch', 'Triển khai'],
        copy: ['Test offers, proposals, and customer touchpoints.', 'Kiểm thử đề xuất, thông điệp và các điểm chạm thực tế.'],
        question: ['Does the message resonate?', 'Thông điệp có chạm đúng nhu cầu?'],
        iconPath: 'M4 12h16m-6-6 6 6-6 6',
      },
      {
        id: 'iterate',
        title: ['Iterate', 'Tối ưu'],
        copy: ['Learn from buyer feedback and sharpen fit.', 'Thu thập phản hồi thị trường để tinh chỉnh chiến lược.'],
        question: ['What earned the buyer’s trust?', 'Điều gì khiến khách hàng tin tưởng?'],
        iconPath: 'M4 13l5 5 11-12',
      },
    ],
  },
  beyond: {
    sectionId: 'beyond-marketing',
    eyebrow: ['Competitive edge', 'Lợi thế khác biệt'],
    heading: ['Marketing Strategy Backed by Tech Fluency.', 'Tư duy chiến lược kết hợp am hiểu công nghệ.'],
    paragraphs: [
      [
        'My software background helps me work with engineers and assess where AI can improve the customer experience.',
        'Nền tảng phần mềm giúp mình làm việc với kỹ sư và đánh giá khi nào AI có thể cải thiện trải nghiệm khách hàng.',
      ],
    ],
    tags: [
      ['Customer psychology', 'Tâm lý khách hàng'],
      ['Market positioning', 'Định vị thị trường'],
      ['Value communication', 'Truyền tải giá trị'],
      ['Tech & AI fluency', 'Am hiểu công nghệ & AI'],
      ['Entrepreneurial mindset', 'Tư duy khởi nghiệp'],
    ],
  },
  contact: {
    eyebrow: ['Get in touch', 'Kết nối'],
    heading: ['Let’s connect.', 'Cùng kết nối.'],
    description: [
      'I’d love to hear about a product you’re building, explore a partnership or talk about a role on your team. I’m especially curious about how people choose and trust new technology.',
      'Mình muốn nghe về sản phẩm bạn đang xây dựng, cùng bàn chuyện hợp tác hoặc tìm hiểu cơ hội trong đội ngũ của bạn. Mình đặc biệt quan tâm đến cách mọi người chọn và tin dùng công nghệ mới.',
    ],
    note: ['Currently building TISOBI', 'Đang xây dựng TISOBI'],
    emailLabel: ['Get in Touch', 'Gửi email'],
    resumeLabel: ['Download Résumé', 'Tải CV'],
  },
};

