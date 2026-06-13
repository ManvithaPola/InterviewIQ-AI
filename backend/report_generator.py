from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    ListFlowable,
    ListItem,
)
from reportlab.lib.styles import getSampleStyleSheet

def generate_report(filename, data):

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    story.append(
        Paragraph(
            "<b>InterviewIQ AI - Performance Report</b>",
            styles["Title"]
        )
    )

    story.append(Spacer(1, 20))

    story.append(
        Paragraph(
            f"Interview Type: {data['interview_type']}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Overall Score: {data['overall_score']}/10",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Technical Knowledge: {data['technical_knowledge']}/10",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Communication: {data['communication']}/10",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Project Understanding: {data['project_understanding']}/10",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Confidence: {data['confidence']}/10",
            styles["BodyText"]
        )
    )

    story.append(Spacer(1, 20))

    story.append(
        Paragraph("<b>Strengths</b>", styles["Heading2"])
    )

    strengths = [
        ListItem(
            Paragraph(item, styles["BodyText"])
        )
        for item in data["strengths"]
    ]

    story.append(
        ListFlowable(
            strengths,
            bulletType="bullet"
        )
    )

    story.append(Spacer(1, 20))

    story.append(
        Paragraph(
            "<b>Areas to Improve</b>",
            styles["Heading2"]
        )
    )

    improvements = [
        ListItem(
            Paragraph(item, styles["BodyText"])
        )
        for item in data["improvements"]
    ]

    story.append(
        ListFlowable(
            improvements,
            bulletType="bullet"
        )
    )

    story.append(Spacer(1, 20))

    if data["overall_score"] >= 8:
        recommendation = (
            "You are ready for placement interviews."
        )

    elif data["overall_score"] >= 6:
        recommendation = (
            "Good progress. Continue practicing."
        )

    else:
        recommendation = (
            "More preparation is recommended."
        )

    story.append(
        Paragraph(
            "<b>AI Recommendation</b>",
            styles["Heading2"]
        )
    )

    story.append(
        Paragraph(
            recommendation,
            styles["BodyText"]
        )
    )

    doc.build(story)