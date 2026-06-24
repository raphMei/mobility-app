package fr.mobilite.service;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import nl.martijndwars.webpush.Notification;
import nl.martijndwars.webpush.PushService;
import nl.martijndwars.webpush.Subscription;
import org.bouncycastle.jce.provider.BouncyCastleProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.Security;

/** Envoi de notifications Web Push (VAPID) via la lib nl.martijndwars:web-push. */
@Service
public class NotificationSender {

    private static final Logger log = LoggerFactory.getLogger(NotificationSender.class);

    private final ObjectMapper mapper = new ObjectMapper()
            .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    private final PushService pushService;

    public NotificationSender(
            @Value("${app.vapid.public-key}") String publicKey,
            @Value("${app.vapid.private-key}") String privateKey,
            @Value("${app.vapid.subject}") String subject) {
        PushService ps = null;
        if (publicKey == null || publicKey.isBlank() || privateKey == null || privateKey.isBlank()) {
            log.warn("Clés VAPID non configurées (VAPID_PUBLIC/VAPID_PRIVATE) — envoi de Web Push désactivé.");
        } else {
            if (Security.getProvider(BouncyCastleProvider.PROVIDER_NAME) == null) {
                Security.addProvider(new BouncyCastleProvider());
            }
            try {
                ps = new PushService(publicKey, privateKey, subject);
            } catch (Exception e) {
                log.error("Impossible d'initialiser le PushService VAPID : {}", e.getMessage());
            }
        }
        this.pushService = ps;
    }

    /** Envoie un push à la souscription (JSON brut du PushSubscription navigateur).
     *  @return true si l'envoi a abouti (2xx), false sinon. */
    public boolean send(String subscriptionJson, String title, String body, String url) {
        if (pushService == null || subscriptionJson == null) return false;
        try {
            Subscription sub = mapper.readValue(subscriptionJson, Subscription.class);
            String payload = mapper.writeValueAsString(new Payload(title, body, url));
            var response = pushService.send(new Notification(sub, payload));
            int status = response.getStatusLine().getStatusCode();
            if (status >= 200 && status < 300) return true;
            log.warn("Push non délivré (HTTP {})", status);
            return false;
        } catch (Exception e) {
            log.warn("Échec d'envoi push : {}", e.getMessage());
            return false;
        }
    }

    record Payload(String title, String body, String url) {}
}
