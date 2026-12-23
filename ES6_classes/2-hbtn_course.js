export default class HolbertonCourse {
  constructor(name, length, students) {
    this.name = name;
    this.length = length;
    this.students = students;
  }

  set name(name) {
    if (typeof (name) !== 'string') {
      throw new TypeError('Name must be a string');
    } else {
      this._name = name;
    }
  }

  set length(length) {
    if (typeof (length) !== 'number') {
      throw new TypeError('Length must be a number');
    } else {
      this._length = length;
    }
  }

  set students(students) {
    if (!students.isArray) {
      throw new TypeError('Students must be an array');
    } else {
      this._students = students;
    }
  }

  get name() { return this._name; }

  get length() { return this._length; }

  get students() { return this._students; }
}
