package com.tyler.forge_api;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<Person, Long> {

    // This finds the top 10 scores sorted by the highest number
    List<Person> findTop10ByOrderByIdDesc();
}
