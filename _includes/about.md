I am currently a **Senior Researcher** at AI Lab, Huawei Hong Kong Research Center (prev. **Huawei Noah Speech and Semantic Lab**). I will be joining the **School of Artificial Intelligence at The Chinese University of Hong Kong, Shenzhen (CUHK-Shenzhen)** as an **Assistant Professor** on Jan 2027. I received my Ph.D. from **The Chinese University of Hong Kong (CUHK)** in 2020, advised by Prof. [Kam-Fai Wong](https://www.se.cuhk.edu.hk/people/academic-staff/prof-wong-kam-fai/), and my B.S. in Computer Science and Technology from the **University of Science and Technology of China (USTC)** in 2016.

My research focuses on **building reliable and scalable autonomous agents** that can effectively and proactively accomplish complex real-world tasks. I co-led the development of the **ToolACE** series, which explores scalable data generation and learning for LLM Tool Use. The [released model](https://huggingface.co/Team-ACE/ToolACE-8B) achieved the highest score among 8B-scale models on the [Berkeley Function Calling Leaderboard (BFCL-v3)](https://gorilla.cs.berkeley.edu/leaderboard.html), with **over 900k total downloads** on HuggingFace. Our work received the **ACL 2024 Outstanding Paper Award**.

**📢 Prospective Students:** I am actively recruiting **MPhil/PhD students (since 27 Fall), and Research Assistants (RAs)** to join my research group at CUHK-Shenzhen. If you are interested in LLM agents, reliable reasoning, or related topics (see below), please feel free to reach out via email with your CV and a brief self-introduction.

<h2 id="research-interests">Research interests</h2>

- **Agentic Learning & Tool Use:** Developing scalable and effective approaches to equip LLMs with tool-use and interaction capabilities. My research explores agentic data generation and associated learning methods (e.g., Agentic RL), with representative work such as the **ToolACE series** ([ToolACE](https://arxiv.org/abs/2409.00920), [ToolACE-R](https://arxiv.org/abs/2504.01400), [ToolACE-MT](https://arxiv.org/abs/2508.12685), etc.).

- **Agentic Efficiency & Usability:** Making LLM agents more efficient, adaptive, and proactive. I am interested in approaches that improve both training and inference. Our work includes [ACE-Router](https://arxiv.org/abs/2601.08276).

- **Reliable Reasoning:** Improving the reliability of multi-step reasoning in LLMs and agents. My interests include **reasoning verification, step-level credit assignment, and adaptive test-time computation**. We have explored these directions in [ARTIS](https://arxiv.org/abs/2602.01709), [SRCA](https://arxiv.org/abs/2505.17829), etc.

- **Advanced Topics in LLM Agents:** Exploring emerging challenges in developing **next-generation agents**, like **long-horizon tasks, memory, personalization, agentic evaluation, world modeling, multimodal agents, RSI**, etc.

<h2 id="recent-news">Recent News</h2>

{% for item in site.data.news %}
- **{{ item.date }}** — {{ item.text }}
{% endfor %}
