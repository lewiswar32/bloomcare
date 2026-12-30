import Card from "../components/Card";


export default function Home() {

  return (

    <div className="page">


      <div className="header">

        <div>

          <p className="small">
            Good evening ❤️
          </p>

          <h1>
            BloomCare 🌸
          </h1>

        </div>


        <div className="profile">
          ✨
        </div>

      </div>



      <div className="heroCard">

        <h2>
          Today's Overview
        </h2>


        <div className="circleProgress">

          75%

        </div>


        <p>
          Everything is looking balanced today ✨
        </p>


      </div>




      <Card title="🌸 Cycle">

        <h2>
          Day 14
        </h2>

        <p>
          Next phase approaching
        </p>

      </Card>




      <Card title="😊 Mood">

        <p>
          Feeling: Happy
        </p>

        <p>
          Energy: ⚡ High
        </p>

      </Card>




      <Card title="📝 Notes">

        <p>
          Keep your memories and thoughts safe
        </p>

      </Card>



    </div>

  );

}
