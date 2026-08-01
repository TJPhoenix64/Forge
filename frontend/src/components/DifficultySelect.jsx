function DifficultySelect(){
    return(
    <>
    <label for="cars">Choose your vehicles:</label>
    <br />
        <select name="cars" id="cars" multiple size="3">
          <option value="volvo">Easy</option>
          <option value="saab">Medium</option>
          <option value="opel">Hard</option>
        </select>
        </>
    )
}

export default DifficultySelect