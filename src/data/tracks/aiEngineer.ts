import type { PortfolioTrackData } from '../../types/portfolio';

export const AI_ENGINEER_TRACK: PortfolioTrackData = {
  id: 'ai-engineer',
  pageTitle: ['Phil Huynh — AI Engineer', 'Phil Huynh — Kỹ sư AI'],
  role: ['AI Engineer', 'Kỹ sư AI'],
  hero: {
    greeting: ["Hello, I'm", 'Xin chào, tôi là'],
    portraitAlt: ['Portrait of Phil Huynh', 'Ảnh chân dung Phil Huynh'],
    descriptionLead: [
      'Turning business problems into reliable AI & software systems.',
      'Giải quyết bài toán doanh nghiệp bằng hệ thống AI và phần mềm thực tiễn.',
    ],
    descriptionBody: [
      'Software Engineering student at FPT University, full-stack developer, and founder of TISOBI. I build conversational AI, AI agents, and workflow automation.',
      'Mình là sinh viên Kỹ thuật phần mềm tại Đại học FPT, lập trình viên full-stack và nhà sáng lập TISOBI. Mình xây dựng AI hội thoại, AI Agent và quy trình tự động hóa.',
    ],
    exploreProjects: ['Explore My Projects', 'Khám phá dự án'],
    focusTitle: ['Focus areas', 'Trọng tâm'],
    focusItems: [
      ['AI Agents', 'AI Agent'],
      ['Automation', 'Tự động hóa'],
      ['Full-stack', 'Full-stack'],
    ],
    location: ['Based in Vietnam', 'Việt Nam'],
    scrollExplore: ['Scroll to explore', 'Cuộn để khám phá'],
  },
  about: {
    eyebrow: ['About me', 'Giới thiệu'],
    heading: ['Engineering Systems Beyond Code.', 'Từ kiến trúc phần mềm đến hệ thống AI.'],
    paragraphs: [
      [
        'I started in Software Engineering, building web applications and learning how backend services, databases, and software architectures fit together.',
        'Mình bắt đầu với Kỹ thuật phần mềm, xây dựng ứng dụng web và tìm hiểu cách backend, cơ sở dữ liệu và kiến trúc phần mềm phối hợp với nhau.',
      ],
      [
        'Building conversational AI and automation workflows for a hotel concierge robot, shipping a marketplace web platform, and developing TISOBI pushed me to connect LLM capabilities with reliable software engineering and real operational workflows.',
        'Qua việc xây dựng AI hội thoại và workflow tự động hóa cho robot lễ tân khách sạn, phát triển nền tảng web kết nối việc nhỏ và sáng lập TISOBI, mình tập trung kết nối năng lực AI với kỹ thuật phần mềm tin cậy và quy trình vận hành thực tế.',
      ],
    ],
    quote: ['Technology should serve the problem.', 'Chọn công nghệ phù hợp với bài toán.'],
    facts: [
      {
        label: ['Education', 'Học vấn'],
        value: ['Software Engineering, FPT University', 'Kỹ thuật phần mềm, Đại học FPT'],
      },
      {
        label: ['Current venture', 'Dự án đang phát triển'],
        value: ['TISOBI', 'TISOBI'],
      },
      {
        label: ['Technical focus', 'Trọng tâm kỹ thuật'],
        value: [
          'AI agents, conversational AI, workflow automation, and full-stack engineering',
          'AI Agent, AI hội thoại, tự động hóa quy trình và kỹ thuật full-stack',
        ],
      },
      {
        label: ['Based in', 'Nơi làm việc'],
        value: ['Vietnam', 'Việt Nam'],
      },
    ],
  },
  expertiseSection: {
    eyebrow: ['Expertise', 'Chuyên môn'],
    heading: ['AI skills in practice.', 'Kỹ năng AI qua dự án.'],
    items: [
      {
        id: 'ai-agents',
        title: ['AI Agents & Conversational Systems', 'AI Agent và hệ thống hội thoại'],
        state: ['Project experience · Ongoing learning', 'Kinh nghiệm dự án · Đang đào sâu'],
        copy: [
          'Built the conversational AI for HC-Robot, an autonomous hotel concierge robot. Continuing to explore tool-calling agents, structured prompts, and human-in-the-loop review.',
          'Mình xây dựng AI hội thoại cho robot lễ tân HC-Robot và tiếp tục phát triển các AI Agent biết gọi công cụ, điều phối prompt và kiểm duyệt thủ công.',
        ],
        tags: [
          ['Conversational AI', 'AI agents', 'Tool calling', 'Human review'],
          ['AI hội thoại', 'AI Agent', 'Gọi công cụ', 'Kiểm duyệt thủ công'],
        ],
      },
      {
        id: 'workflow-automation',
        title: ['Workflow Automation & Integration', 'Tự động hóa quy trình và tích hợp'],
        state: ['Project experience · Ongoing learning', 'Kinh nghiệm dự án · Đang đào sâu'],
        copy: [
          'Built automation workflows for HC-Robot and designing business workflow automation architectures through TISOBI.',
          'Mình xây dựng workflow cho HC-Robot và thiết kế các luồng tự động hóa vận hành doanh nghiệp qua TISOBI.',
        ],
        tags: [
          ['Workflow design', 'API integration', 'Webhooks', 'Monitoring'],
          ['Thiết kế workflow', 'Tích hợp API', 'Webhooks', 'Giám sát'],
        ],
      },
      {
        id: 'full-stack',
        title: ['Full-stack Software Engineering', 'Phát triển phần mềm full-stack'],
        state: ['Project experience', 'Kinh nghiệm dự án'],
        copy: [
          'Building web applications and backend services with attention to maintainability, clean API contracts, databases, and system design.',
          'Phát triển ứng dụng web và dịch vụ backend, chú trọng khả năng bảo trì, tích hợp API, cơ sở dữ liệu và thiết kế hệ thống.',
        ],
        tags: [
          ['Web applications', 'Backend services', 'REST APIs', 'Databases', 'Git'],
          ['Ứng dụng web', 'Dịch vụ backend', 'REST API', 'Cơ sở dữ liệu', 'Git'],
        ],
      },
      {
        id: 'system-architecture',
        title: ['Solution Architecture & Reliability', 'Kiến trúc giải pháp và độ tin cậy'],
        state: ['Project & venture experience', 'Kinh nghiệm dự án & khởi nghiệp'],
        copy: [
          'Translating operational requirements into scoped technical architectures, edge-case testing, and maintainable automation pipelines.',
          'Chuyển hóa yêu cầu vận hành thành kiến trúc kỹ thuật gọn gàng, kiểm thử các ca biên và đảm bảo tính ổn định khi vận hành.',
        ],
        tags: [
          ['System design', 'Problem scoping', 'Reliability testing', 'Scalability'],
          ['Thiết kế hệ thống', 'Khoanh vùng bài toán', 'Kiểm thử độ ổn định', 'Mở rộng hệ thống'],
        ],
      },
    ],
  },
  projectsSection: {
    eyebrow: ['Selected work', 'Dự án tiêu biểu'],
    heading: ['Engineering Projects & Systems.', 'Dự án kỹ thuật, bài toán và bài học.'],
    intro: [
      'Three engineering and venture projects that shaped how I design AI systems, backend integrations, and software workflows.',
      'Ba dự án định hình cách mình thiết kế hệ thống AI, tích hợp backend và xây dựng phần mềm giải quyết bài toán thực.',
    ],
    items: [
      {
        slug: 'hc-robot',
        name: 'HC-Robot Concierge',
        category: ['Robotics / AI Engineering', 'Robot / Kỹ thuật AI'],
        role: ['Full-stack & AI Developer', 'Lập trình viên Full-stack & AI'],
        title: [
          'HC-Robot — An Autonomous Hotel Concierge System',
          'HC-Robot — Robot lễ tân tự hành cho khách sạn',
        ],
        mark: 'M8 10h32v27H8z M16 21h3m10 0h3m-14 8h12 M24 10V4m-5 39h10 M4 19v10m40-10v10',
        summary: [
          'A student engineering project for an autonomous hotel concierge robot. I built its conversational AI and automation workflows.',
          'Đồ án robot lễ tân tự hành cho khách sạn. Mình xây dựng AI hội thoại và quy trình tự động hóa cho robot.',
        ],
        sections: [
          {
            title: ['The problem', 'Bài toán'],
            copy: [
              'Hotel staff handle guest assistance alongside other service duties. The project explored where a robot could help in the hotel lobby.',
              'Nhân viên khách sạn vừa hỗ trợ khách vừa đảm nhiệm nhiều công việc khác. Đồ án tìm hiểu robot có thể hỗ trợ những việc gì tại sảnh.',
            ],
          },
          {
            title: ['Project objective', 'Mục tiêu'],
            copy: [
              'Explore how an autonomous concierge robot could interact with hotel guests and support lobby service workflows.',
              'Tìm hiểu cách robot tự hành có thể giao tiếp với khách và hỗ trợ quy trình phục vụ tại sảnh.',
            ],
          },
          {
            title: ['System overview', 'Tổng quan hệ thống'],
            copy: [
              'The project combines an autonomous robotic platform with conversational AI and workflow automation.',
              'Hệ thống kết hợp nền tảng robot tự hành với AI hội thoại và tự động hóa quy trình.',
            ],
          },
          {
            title: ['My contribution', 'Phần mình thực hiện'],
            copy: [
              'As a full-stack developer, I built the robot’s conversational AI and automation workflows.',
              'Trong vai trò lập trình viên full-stack, mình xây dựng AI hội thoại và các workflow tự động hóa cho robot.',
            ],
          },
          {
            title: ['Project status', 'Tình trạng dự án'],
            copy: [
              'Developed as a student engineering project.',
              'Dự án được thực hiện trong khuôn khổ đồ án sinh viên.',
            ],
          },
        ],
      },
      {
        slug: 'tisobi',
        name: 'TISOBI',
        category: ['Venture / AI Solutions', 'Khởi nghiệp / Giải pháp AI'],
        role: ['Founder & AI Solutions Builder', 'Nhà sáng lập & Xây dựng giải pháp AI'],
        title: [
          'TISOBI — Practical AI Agents & Workflow Automation',
          'TISOBI — Hệ thống AI Agent & Tự động hóa cho doanh nghiệp',
        ],
        mark: 'M24 4 44 15v19L24 45 4 34V15Z M4 15l20 11 20-11M24 26v19M14 10l20 11v10',
        summary: [
          'My independent venture, currently in development, focused on AI agents and workflow automation for businesses.',
          'Dự án mình đang phát triển, tập trung xây dựng AI Agent và tự động hóa quy trình cho doanh nghiệp.',
        ],
        sections: [
          {
            title: ['Technical focus', 'Định hướng kỹ thuật'],
            copy: [
              'I started TISOBI to design practical AI agent and workflow automation systems tailored to real business processes.',
              'Mình bắt đầu TISOBI để thiết kế các hệ thống AI Agent và tự động hóa gắn trực tiếp với quy trình vận hành thực tế của doanh nghiệp.',
            ],
          },
          {
            title: ['Problem assessment', 'Đánh giá bài toán'],
            copy: [
              'I audit target workflows to determine where deterministic automation beats LLMs and where agentic tool calling adds value.',
              'Mình đánh giá quy trình để xác định khâu nào nên dùng tự động hóa cố định và khâu nào cần AI Agent gọi công cụ.',
            ],
          },
          {
            title: ['My responsibilities', 'Công việc của mình'],
            copy: [
              'As founder, I map technical requirements, evaluate APIs and automation architectures, and develop solution proposals.',
              'Trong vai trò nhà sáng lập, mình phân tích yêu cầu kỹ thuật, thiết kế tích hợp API/workflow và xây dựng đề xuất giải pháp.',
            ],
          },
          {
            title: ['Current progress', 'Tiến độ hiện tại'],
            copy: [
              'TISOBI is in development, combining workflow discovery with technical solution prototyping.',
              'TISOBI đang trong giai đoạn phát triển, kết hợp khảo sát quy trình thực tế và thiết kế nguyên mẫu giải pháp.',
            ],
          },
        ],
      },
      {
        slug: 'snapon',
        name: 'SnapOn',
        category: ['Startup / Full-stack Web', 'Startup / Nền tảng web'],
        role: ['Full-stack Developer', 'Lập trình viên full-stack'],
        title: [
          'SnapOn — Engineering a Task-Based Service Marketplace',
          'SnapOn — Xây dựng nền tảng web kết nối việc nhỏ',
        ],
        mark: 'M5 9h15v14H5z M28 26h15v14H28z M20 16h14v10m-6 7H14V23 M10 16h5m18 17h5',
        summary: [
          'A peer-to-peer marketplace web platform for small everyday tasks. The startup ended after five months of development.',
          'Nền tảng web kết nối người cần giúp làm việc nhỏ với người nhận việc. Startup dừng sau 5 tháng phát triển.',
        ],
        sections: [
          {
            title: ['The problem', 'Bài toán'],
            copy: [
              'People who need help with a small everyday task need a reliable platform to connect with someone nearby who can complete it.',
              'Người dùng cần một nền tảng gọn nhẹ để đăng các công việc nhỏ hằng ngày và kết nối với người phù hợp.',
            ],
          },
          {
            title: ['System idea', 'Kiến trúc ứng dụng'],
            copy: [
              'SnapOn was built as a two-sided web application connecting task posters and task helpers.',
              'SnapOn được thiết kế dưới dạng ứng dụng web hai chiều kết nối người đăng việc và người nhận việc.',
            ],
          },
          {
            title: ['My contribution', 'Phần mình thực hiện'],
            copy: [
              'I worked as a full-stack developer implementing core web application workflows and backend integration.',
              'Mình tham gia phát triển các luồng chức năng web và tích hợp backend với vai trò lập trình viên full-stack.',
            ],
          },
          {
            title: ['Outcome', 'Kết quả'],
            copy: [
              'The startup ended after five months of development due to team and market challenges.',
              'Startup dừng sau 5 tháng phát triển vì gặp khó khăn về đội ngũ và thị trường.',
            ],
          },
        ],
      },
    ],
  },
  experienceSection: {
    eyebrow: ['Experience', 'Kinh nghiệm'],
    heading: ['Building, Integrating & Learning.', 'Học qua những hệ thống thực tế.'],
    items: [
      {
        id: 'tisobi',
        organization: ['TISOBI', 'TISOBI'],
        title: ['Founder', 'Nhà sáng lập'],
        copy: [
          'Architecting AI agent and workflow automation proposals tailored to business operations for an independent venture in development.',
          'Thiết kế giải pháp AI Agent và quy trình tự động hóa gắn với vận hành doanh nghiệp cho dự án đang phát triển.',
        ],
      },
      {
        id: 'hc-robot',
        organization: ['HC-Robot Concierge', 'HC-Robot Concierge'],
        title: ['Full-stack & AI Developer', 'Lập trình viên Full-stack & AI'],
        copy: [
          'Built conversational AI and automation workflows for an autonomous hotel lobby concierge robot.',
          'Xây dựng AI hội thoại và workflow tự động hóa cho robot lễ tân khách sạn tự hành.',
        ],
      },
      {
        id: 'snapon',
        organization: ['SnapOn', 'SnapOn'],
        title: ['Full-stack Developer', 'Lập trình viên full-stack'],
        copy: [
          'Developed full-stack features for a peer-to-peer marketplace for small jobs. Ended after five months of development.',
          'Phát triển tính năng full-stack cho nền tảng kết nối việc nhỏ. Dự án dừng sau 5 tháng phát triển.',
        ],
      },
      {
        id: 'fpt',
        organization: ['FPT University', 'Đại học FPT'],
        title: ['Software Engineering', 'Kỹ thuật phần mềm'],
        copy: [
          'Building a foundation in programming, software architecture, databases, and collaborative software development.',
          'Xây dựng nền tảng về lập trình, kiến trúc phần mềm, cơ sở dữ liệu và phát triển phần mềm theo nhóm.',
        ],
      },
    ],
  },
  approachSection: {
    eyebrow: ['Engineering workflow', 'Cách mình xây dựng'],
    heading: ['Understand First. Engineer with Purpose.', 'Hiểu rõ vấn đề trước khi code.'],
    steps: [
      {
        id: 'discover',
        title: ['Discover', 'Tìm hiểu'],
        copy: ['Map the workflow, users, and constraints.', 'Tìm hiểu quy trình, người dùng và ràng buộc kỹ thuật.'],
        question: ['What problem are we solving?', 'Mình đang giải quyết vấn đề gì?'],
        iconPath: 'M4 12h9m-4-5v10m8-7h3m-3 4h3',
      },
      {
        id: 'analyze',
        title: ['Analyze', 'Phân tích'],
        copy: ['Find bottlenecks and decide where AI fits.', 'Tìm điểm nghẽn và xác định khâu nào cần AI.'],
        question: ['Does this need an LLM or deterministic code?', 'Khâu này cần AI hay logic truyền thống?'],
        iconPath: 'M4 19h16M6 15l4-5 4 3 5-7',
      },
      {
        id: 'design',
        title: ['Design', 'Thiết kế'],
        copy: ['Choose a simple, maintainable architecture.', 'Chọn kiến trúc đơn giản và dễ bảo trì.'],
        question: ['What is the cleanest reliable design?', 'Kiến trúc nào gọn và ít lỗi nhất?'],
        iconPath: 'M4 6h6v6H4z m10 6h6v6h-6z M10 9h7v3',
      },
      {
        id: 'build',
        title: ['Build', 'Xây dựng'],
        copy: ['Implement, integrate APIs, and test edge cases.', 'Triển khai, tích hợp API và kiểm thử ca biên.'],
        question: ['Will it run reliably in production?', 'Hệ thống có chạy ổn định trong thực tế không?'],
        iconPath: 'M4 12l4-4m-4 4 4 4m12-4-4-4m4 4-4 4m-3-10-2 12',
      },
      {
        id: 'evaluate',
        title: ['Evaluate', 'Đánh giá'],
        copy: ['Monitor outputs, handle failures, and iterate.', 'Theo dõi đầu ra, xử lý lỗi và cải tiến.'],
        question: ['Did it improve speed and accuracy?', 'Hệ thống đã cải thiện hiệu quả ở đâu?'],
        iconPath: 'M4 13l5 5 11-12',
      },
    ],
  },
  beyond: {
    sectionId: 'beyond-engineering',
    eyebrow: ['Beyond code', 'Ngoài kỹ thuật'],
    heading: ['Great AI Systems Require Business Context.', 'Hệ thống AI tốt cần gắn với bài toán kinh doanh.'],
    paragraphs: [
      [
        'Understanding customer behavior and business workflows helps me design AI systems people actually adopt rather than over-engineered demos.',
        'Hiểu hành vi người dùng và quy trình vận hành doanh nghiệp giúp mình xây dựng giải pháp AI được ứng dụng thật, thay vì chỉ dừng ở bản demo.',
      ],
      [
        'Alongside building AI agents and automation workflows, I plan to deepen my DevOps skills so these systems scale cleanly in production.',
        'Song song với AI Agent và tự động hóa, mình dự kiến đào sâu thêm DevOps khi các dự án bước vào giai đoạn mở rộng quy mô.',
      ],
    ],
    tags: [
      ['AI adoption', 'Ứng dụng AI thực tế'],
      ['Operational workflows', 'Quy trình vận hành'],
      ['Product thinking', 'Tư duy sản phẩm'],
      ['Human-in-the-loop', 'Kiểm duyệt con người'],
      ['DevOps readiness', 'Sẵn sàng mở rộng'],
    ],
  },
  contact: {
    eyebrow: ['Get in touch', 'Liên hệ'],
    heading: ['Hiring for AI Engineering or Automation?', 'Đang tìm Kỹ sư AI hoặc Tự động hóa?'],
    description: [
      "I'm open to AI Engineer, AI Solutions Engineer, and Full-stack Automation opportunities, as well as practical engineering collaborations.",
      'Mình sẵn sàng trao đổi về các vị trí AI Engineer, AI Solutions Engineer, tự động hóa quy trình và các dự án phần mềm thực tế.',
    ],
    note: ['Contact details and résumé will be added here.', 'Thông tin liên hệ và CV sẽ được cập nhật tại đây.'],
    emailLabel: ['Get in Touch', 'Gửi email'],
    resumeLabel: ['Download Résumé', 'Tải CV'],
  },
};

