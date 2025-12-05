import React, { useState } from "react";
import "./App.css";
import Tag from "./components/Tag";
import Fazo from "./components/Fazo";
import Transcap from "./components/Transcap";

const App = () => {
  const [activeTab, setActiveTab] = useState("Holdings");

  const tabs = ["Holdings", "Fazo", "Transalliance Capital"];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "Holdings":
        return <Tag />;
      case "Alliance Pay":
        return (
          <div className="tab-content">
            <h3>Alliance Pay Signature generator</h3>
            <p>Content for Alliance Pay</p>
          </div>
        );
      case "Transalliance Capital":
        return <Transcap />;
      case "Fazo":
        return <Fazo />;
      case "Transalliance Mineral":
        return (
          <div className="tab-content">
            <h3>Transalliance Mineral Signature generator</h3>
            <p>Content for Transalliance Mineral</p>
          </div>
        );
      case "Mondu":
        return (
          <div className="tab-content">
            <h3>Mondu Signature generator</h3>
            <p>Content for Mondu</p>
          </div>
        );
      default:
        return <Tag />;
    }
  };

  return (
    <div>
      <div className="header">
        <img src="/logo.png" alt="Logo" className="logo" />
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="content">{renderActiveComponent()}</div>
    </div>
  );
};

export default App;
