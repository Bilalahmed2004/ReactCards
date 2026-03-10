import Card from './components/Card'
import './App.css'

const App = () => {
  const freelancers = [
    {
      name: "Wade Wilson",
      available: "available",
      payPerHour: "$55/h",
      image: "data:image/jpeg;base64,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",
      profession: "UI/UX Designer",
      designation: "Epic Coder",
      lang1: "UI",
      lang2 : "UX",
      lang3 : "Photoshop",
      para: "Creative designer focused on modern interfaces and user friendly experiences",
      buttonText: "View Profile",
    
    },
    {
      name: "Sophia Williams",
      payPerHour: "$60/h",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      profession: "Web Developer",
      designation: "Freelancer",
      lang1: "php",
      lang2 : "js",
      lang3 : "css",
      para: "Creative designer focused on modern interfaces and user friendly experiences",
      buttonText: "View Profile"
    },
    {
      name: "Daniel Smith",
      available: "available",
      payPerHour: "$55/h",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
      profession: "Mobile App Developer",
      designation: "Epic Coder",
      lang1: "js",
      lang2 : "dart",
      lang3 : "flutter",
      para: "Mobile app developer creating fast secure apps for multiple platforms",
      buttonText: "View Profile"
    },
    {
      name: "Emily Brown",
      payPerHour: "$40/h",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      profession: "UI/UX Designer",
      designation: "Freelancer",
      lang1: "Figma",
      lang2 : "Html",
      lang3 : "UX",
      para: "UI UX designer passionate about clean layouts and smooth interactions",
      buttonText: "View Profile"
    },
    {
      name: "Michael Lee",
      payPerHour: "$70/h",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      profession: "Web Developer",
      designation: "Epic Coder",
      lang1: "Php",
      lang2 : "Laravel",
      lang3 : "js",
      para: "Backend focused developer delivering secure APIs and high performance systems",
      buttonText: "View Profile"
    },
    {
      name: "Olivia Taylor",
      payPerHour: "$50/h",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      profession: "Mobile App Developer",
      designation: "Freelancer",
      lang1: "Dart",
      lang2 : "Flutter",
      lang3 : "Python",
      para: "Android developer building smooth apps with modern design patterns",
      buttonText: "View Profile"

    },
    {
      name: "Chris Anderson",
      available: "available",
      payPerHour: "$65/h",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      profession: "Web Developer",
      designation: "Epic Coder",
      lang1: "JS",
      lang2 : "React js",
      lang3 : "Node Js",
      para: "Full stack developer crafting scalable web applications and dashboards",
      buttonText: "View Profile"

    },
    {
      name: "Isabella Martinez",
      payPerHour: "$48/h",
      image: "https://randomuser.me/api/portraits/women/18.jpg",
      profession: "UI/UX Designer",
      designation: "Freelancer",
      lang1: "Figma",
      lang2 : "React Nativ",
      lang3 : "js",
      para: "Cross platform developer delivering fast apps with beautiful animations",
      buttonText: "View Profile"
    },
    {
      name: "Ryan Wilson",
      available: "available",
      payPerHour: "$80/h",
      image: "https://randomuser.me/api/portraits/men/90.jpg",
      profession: "Mobile App Developer",
      designation: "Epic Coder",
      lang1: "Flutter",
      lang2 : "Dart",
      lang3 : "Python",
      para: "Cross platform developer delivering fast apps with beautiful animations",
      buttonText: "View Profile"
    },
    {
      name: "Ava Thompson",
      payPerHour: "$58/h",
      image: "https://randomuser.me/api/portraits/women/52.jpg",
      profession: "Web Developer",
      designation: "Freelancer",
      lang1: "C#",
      lang2 : ".Net",
      lang3 : "Angular",
      para: "Professional web developer experienced in databases APIs and optimization",
      buttonText: "View Profile"
    }
  ];
  
  return (
    <div className='parent'>
      {freelancers.map(function(elem ,index){
        return <Card key={index} name={elem.name} available={elem.available} pay={elem.payPerHour} img={elem.image} profession={elem.profession} designation={elem.designation} para={elem.para} button={elem.buttonText} lang1={elem.lang1} lang2={elem.lang2} lang3={elem.lang3}/>
      })}
    </div>
  )
}

export default App