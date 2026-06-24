package fr.mobilite.web;

import fr.mobilite.domain.Enums.CompletionStatus;
import fr.mobilite.service.SessionService;
import fr.mobilite.web.Dtos.*;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionService sessions;

    public SessionController(SessionService sessions) {
        this.sessions = sessions;
    }

    @GetMapping
    public List<SessionDto> list(@AuthenticationPrincipal UUID userId) {
        return sessions.list(userId).stream().map(Mappers::session).toList();
    }

    @GetMapping("/today")
    public SessionDto today(@AuthenticationPrincipal UUID userId) {
        return Mappers.session(sessions.getOrCreateToday(userId));
    }

    @PostMapping("/{id}/start")
    public SessionDto start(@AuthenticationPrincipal UUID userId, @PathVariable UUID id) {
        return Mappers.session(sessions.start(userId, id));
    }

    @PostMapping("/{id}/complete")
    public SessionDto complete(@AuthenticationPrincipal UUID userId, @PathVariable UUID id,
                               @RequestBody(required = false) CompleteRequest req) {
        Integer dur = req == null ? null : req.durationActualSeconds();
        return Mappers.session(sessions.complete(userId, id, dur));
    }

    @PostMapping("/{id}/skip")
    public SessionDto skip(@AuthenticationPrincipal UUID userId, @PathVariable UUID id) {
        return Mappers.session(sessions.skip(userId, id));
    }

    @PutMapping("/{id}/feedback")
    public SessionDto feedback(@AuthenticationPrincipal UUID userId, @PathVariable UUID id,
                               @Valid @RequestBody FeedbackRequest req) {
        return Mappers.session(sessions.feedback(userId, id, req));
    }

    @PostMapping("/{id}/exercises/{exId}/done")
    public SessionDto markDone(@AuthenticationPrincipal UUID userId, @PathVariable UUID id, @PathVariable Long exId) {
        return Mappers.session(sessions.markExercise(userId, id, exId, CompletionStatus.DONE));
    }

    @PostMapping("/{id}/exercises/{exId}/skip")
    public SessionDto markSkip(@AuthenticationPrincipal UUID userId, @PathVariable UUID id, @PathVariable Long exId) {
        return Mappers.session(sessions.markExercise(userId, id, exId, CompletionStatus.SKIPPED));
    }
}
