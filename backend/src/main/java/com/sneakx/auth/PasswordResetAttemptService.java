
package com.sneakx.auth;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PasswordResetAttemptService {

    private static final int MAX_OTP_ATTEMPTS = 5;

    private final PasswordResetTokenRepository passwordResetTokenRepository;

    public PasswordResetAttemptService(
            PasswordResetTokenRepository passwordResetTokenRepository) {
        this.passwordResetTokenRepository = passwordResetTokenRepository;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public int recordFailedAttempt(Long tokenId) {

        PasswordResetToken resetToken = passwordResetTokenRepository
                .findByIdForUpdate(tokenId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid or expired OTP"));

        if (resetToken.getAttempts() < MAX_OTP_ATTEMPTS) {
            resetToken.incrementAttempts();
            passwordResetTokenRepository.saveAndFlush(resetToken);
        }

        return resetToken.getAttempts();
    }
}
