function Sanjay(About){
    return function Sow(props){
      console.log("renderd",About.name,"props:",props)
      return <About{...props}/>
    }
}
export default Sanjay