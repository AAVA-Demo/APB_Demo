(function(){
'use strict';
angular.module('creditCardApp').controller('dashboardController',['$scope','kpiService','creditCardDataFactory',function($scope,kpiService,creditCardDataFactory){
$scope.kpiData={};
$scope.cards=[];
$scope.error=null;
kpiService.getKPISummary().then(function(summary){
$scope.kpiData=summary;
}).catch(function(err){
$scope.error='Failed to load KPI data';
});
creditCardDataFactory.fetchAllCards().then(function(cards){
$scope.cards=cards;
}).catch(function(err){
$scope.error='Failed to load credit card data';
});
}]);
})();