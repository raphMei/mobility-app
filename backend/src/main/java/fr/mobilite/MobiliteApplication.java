package fr.mobilite;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class MobiliteApplication {
    public static void main(String[] args) {
        SpringApplication.run(MobiliteApplication.class, args);
    }
}
