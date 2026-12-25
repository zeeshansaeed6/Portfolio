import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4 aria-level={3}>Software Developer Intern</h4>
                <h5 aria-level={4}>AccioJob</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built 14+ REST endpoints in Node.js and Express with JWT authentication and role-based access control, cut average API latency by 32% by reworking MongoDB aggregation pipelines and indexes, and built modular React workflows with custom hooks and shared state.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4 aria-level={3}>Data Analytics & Technology</h4>
                <h5 aria-level={4}>Deloitte Australia (Job Simulation)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Applied data analytics, visualization, and cloud solution architecture methodologies through production simulations. Analyzed complex datasets and engineered insightful dashboards to drive strategic decisions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4 aria-level={3}>Bachelor's Degree</h4>
                <h5 aria-level={4}>Osmania University (Sem 5)</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Pursuing undergraduate degree in engineering at Osmania University, Hyderabad (Started 2024). Deepening expertise in Data Structures & Algorithms (DSA), Generative AI, full-stack systems, and scalable backend architecture.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

