import gulp from 'gulp';
import shell from 'gulp-shell';

gulp.task('default', shell.task(['parcel index.html']));

gulp.task('build', shell.task(['parcel build index.html']));

gulp.task('test', shell.task(['mocha test/**/*.js']));

gulp.task('cypress', shell.task(['npx cypress run']));

gulp.task('serve-and-test', gulp.series(
  shell.task(['parcel build index.html']),
  gulp.parallel(
    shell.task(['parcel index.html --port 1234'], { async: true }),
    shell.task(['sleep 5 && npm test'])
  )
));

gulp.task('lint', shell.task(['npx eslint src/**/*.js']));

gulp.task('format', shell.task(['npx prettier --write src/**/*.js']));