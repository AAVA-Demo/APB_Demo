(function() {
'use strict';
angular.module('transactionManagement')
.service('DateUtilService', [function() {
this.formatDate = function(date, format) {
if (!date) return '';
if (typeof moment !== 'undefined') {
return moment(date).format(format || 'YYYY-MM-DD');
}
var d = new Date(date);
var year = d.getFullYear();
var month = ('0' + (d.getMonth() + 1)).slice(-2);
var day = ('0' + d.getDate()).slice(-2);
return year + '-' + month + '-' + day;
};
this.getMonthRange = function(monthsBack) {
var endDate = new Date();
var startDate = new Date();
startDate.setMonth(startDate.getMonth() - monthsBack);
return {
startDate: this.formatDate(startDate),
endDate: this.formatDate(endDate)
};
};
this.parseDate = function(dateString) {
return new Date(dateString);
};
this.getMonthKey = function(date) {
var d = new Date(date);
var year = d.getFullYear();
var month = ('0' + (d.getMonth() + 1)).slice(-2);
return year + '-' + month;
};
}]);
})();