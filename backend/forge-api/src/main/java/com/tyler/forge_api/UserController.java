package com.tyler.forge_api;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*") // Allows your game to talk to the API
public class UserController {

    private final UserRepository repository;

    public UserController(UserRepository repository) {
        this.repository = repository;
    }

    // GET the leaderboard
    @GetMapping
    public List<Person> getLeaderboard() {
        return repository.findTop10ByOrderByIdDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Person> getUser(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST a new score
    @PostMapping
    public Person addScore(@RequestBody Person newScore) {
        return repository.save(newScore);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        repository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Person changesUser(@PathVariable long id, @RequestBody Person newPerson) {
        Person person = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        person.setName(newPerson.getName());
        person.setAge(newPerson.getAge());
        return repository.save(person);

    }

}
