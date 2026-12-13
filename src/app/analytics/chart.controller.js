(function(){
'use strict';
angular.module('spendingAnalytics').controller('ChartController',['$scope',function($scope){
const vm=this;
vm.chartData=$scope.chartData;
vm.chartType=$scope.chartType;
}]);
})();