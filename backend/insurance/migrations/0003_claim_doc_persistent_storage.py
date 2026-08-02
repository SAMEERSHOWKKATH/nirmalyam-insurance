import uuid

from django.db import migrations, models


def fill_access_tokens(apps, schema_editor):
    Doc = apps.get_model("insurance", "ClaimAssistanceDocument")
    for doc in Doc.objects.all():
        changed = []
        if not doc.access_token:
            doc.access_token = uuid.uuid4().hex
            changed.append("access_token")
        if not doc.file_data and getattr(doc, "file", None):
            try:
                path = doc.file.path
                with open(path, "rb") as fh:
                    doc.file_data = fh.read()
                changed.append("file_data")
            except Exception:
                pass
        if changed:
            doc.save(update_fields=changed)


class Migration(migrations.Migration):

    dependencies = [
        ("insurance", "0002_claim_assistance"),
    ]

    operations = [
        migrations.AddField(
            model_name="claimassistancedocument",
            name="file_data",
            field=models.BinaryField(blank=True, editable=False, null=True),
        ),
        migrations.AddField(
            model_name="claimassistancedocument",
            name="access_token",
            field=models.CharField(blank=True, default="", max_length=64),
        ),
        migrations.RunPython(fill_access_tokens, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="claimassistancedocument",
            name="access_token",
            field=models.CharField(blank=True, db_index=True, max_length=64, unique=True),
        ),
    ]
