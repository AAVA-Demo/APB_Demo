(function(){
'use strict';
angular.module('spendingAnalytics')
.controller('FilterController',['$scope','FilterService',function($scope,FilterService){
var vm=this;
vm.filters=FilterService.getFilters();
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.updateFilters=function(){
FilterService.setFilters(vm.filters);
$scope.$emit('filtersUpdated');
};
}]);
})();