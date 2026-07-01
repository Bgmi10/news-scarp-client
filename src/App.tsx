import { useEffect, useState } from "react";
import "./App.css";

export interface NewsItem {
  id: number;
  url: string;
  title: string;
  description: string;
  source: string;
  timeago: string;
  createdAt: string;
  updatedAt: string;
}

export default function App() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [live, setLive] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      const res = await fetch("https://news.moviespot.space/news");
      const data = await res.json();
      setNews(data.data);
    };

    fetchNews();
  }, []);

  return (
    <div className="page">
      <div className="news-container">
        <div className="top-text">
          Watch this space for the latest on the war in West Asia.
        </div>

        <div className="header">
          <div className="title">
            Live Updates
            <span className="pulse">
              <span className="dot"></span>
            </span>
          </div>

         
        </div>

        <div className="timeline">
          {news.map((item, index) => (
            <div className="timeline-item" key={item.id}>
              <div className="timeline-left">
                <div className="circle"></div>

                {index !== news.length - 1 && (
                  <div className="vertical-line"></div>
                )}
              </div>

              <div className="timeline-content">
                <div className="time">
                  {new Date(item.createdAt).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}{" "}
                  IST
                </div>

                <a
                  href={item.url}
                  className="headline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.title}
                </a>

                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}