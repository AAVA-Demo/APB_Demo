(function() {
'use strict';
angular.module('spendingAnalytics')
.directive('spendingFilter', function() {
return {
restrict: 'E',
scope: {
filterCriteria: '=',
availableCategories: '=',
onApply: '&',
onClear: '&'
},
template: '<div class="spending-filter">' +
'<div class="row">' +
'<div class="col-md-3">' +
'<label>Start Date:</label>' +
'<input type="date" class="form-control" ng-model="filterCriteria.startDate">' +
'</div>' +
'<div class="col-md-3">' +
'<label>End Date:</label>' +
'<input type="date" class="form-control" ng-model="filterCriteria.endDate">' +
'</div>' +
'<div class="col-md-4">' +
'<label>Categories:</label>' +
'<select class="form-control" ng-model="filterCriteria.categories" multiple>' +
'<option ng-repeat="cat in availableCategories" value="{{cat}}">{{cat}}</option>' +
'</select>' +
'</div>' +
'<div class="col-md-2">' +
'<label>&nbsp;</label>' +
'<button class="btn btn-primary btn-block" ng-click="onApply()">Apply</button>' +
'<button class="btn btn-default btn-block" ng-click="onClear()">Clear</button>' +
'</div>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
element.addClass('spending-filter-wrapper');
}
};
});
})();