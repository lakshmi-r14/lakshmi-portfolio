
            <ul className="about-story__highlights">
              {active.highlights
                .filter((item) => !item.toLowerCase().includes('placeholder'))
                .map((item) => <li key={item}>{item}</li>)}
            </ul>

            {active.photoSrc ? (
              <button type="button" className="about-story__photo" onClick={openPhoto}>
                <img src={active.photoSrc} alt={`${active.institution} — ${active.photoCaption}`} />
                <span><Maximize2 size={14} /> View photograph</span>
              </button>
            ) : (
              <div className="about-story__photo-placeholder">
                <ImageIcon size={20} />
                <span>Photograph can be added for this chapter</span>
              </div>
            )}

            <div className="about-story__note">
              <strong>A note from this chapter</strong>
              <p>{active.notePlaceholder}</p>
            </div>

            <div className="about-story__controls">
              <button type="button" onClick={() => moveChapter(-1)} aria-label="Previous chapter">
                <ArrowLeft size={16} /> Previous
              </button>
              <span>{active.stepNumber} of 04</span>
              <button type="button" onClick={() => moveChapter(1)} aria-label="Next chapter">
                Next <ArrowRight size={16} />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
