(function(){
'use strict';
angular.module('app.cardManagement').controller('CardDetailController',['$scope','$stateParams','CardService','CardComparisonService','cardData',function($scope,$stateParams,CardService,CardComparisonService,cardData){
var vm=this;
vm.card=cardData;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
function init(){
vm.loading=true;
CardComparisonService.getCardSpendAnalysis($stateParams.cardId).then(function(analysis){
vm.spendAnalysis=analysis;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load spend analysis';
vm.loading=false;
console.error(error);
$scope.$apply();
});
}
init();
}]);
})();