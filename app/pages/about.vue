<script setup lang="ts">
// Person schema for the teacher, only once the name is confirmed.
const { teacher, studio } = useStudio()
if (teacher.name) {
  useSchemaOrg([definePerson({
    name: teacher.name,
    knowsLanguage: teacher.languages,
    worksFor: { '@id': `${studio.url}/#identity` },
    jobTitle: 'Vocal teacher',
  })])
}
</script>

<template>
  <ContentPage page-id="about" />
</template>
