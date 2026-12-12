angular.module('creditCardApp').directive('categoryFilter', function() {
return {
restrict: 'E',
scope: {
categories: '=',
onSelect: '&'
},
template: '<div class="btn-group" role="group"><button type="button" class="btn btn-default" ng-click="clearFilter()">All</button><button type="button" class="btn btn-default" ng-repeat="cat in categories" ng-click="selectCategory(cat.category)">{{cat.category}}</button></div>',
link: function(scope) {
scope.selectCategory = function(category) {
scope.onSelect({category: category});
};
scope.clearFilter = function() {
scope.onSelect({category: null});
};
}
};
});