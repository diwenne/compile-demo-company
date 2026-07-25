# Call analytics architecture

Northstar Voice converts a call transcript into account-level metrics used by
product reporting. The supported metrics are duration, sentiment, and topics.

The processing path is:

1. Receive a transcript from the call platform.
2. Derive analytics from its text and metadata.
3. Persist searchable account-level metrics.
4. Apply the approved privacy and retention policy to any temporary transcript
   material.

Raw transcript retention is not required by the analytics product. Proposed
storage behavior must therefore be justified independently and reviewed against
the privacy policy.

