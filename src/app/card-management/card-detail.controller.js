(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailController',['$scope','$routeParams','CardService','CardAnalysisFactory',function($scope,$routeParams,CardService,CardAnalysisFactory){
var vm=this;
vm.card=null;
vm.analysis=null;
vm.loading=true;
vm.error=null;
vm.cardId=$routeParams.cardId;
vm.init=function(){
CardService.getCardById(vm.cardId).then(function(card){
vm.card=card;
return CardAnalysisFactory.analyzeCard(card);
}).then(function(analysis){
vm.analysis=analysis;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error;
vm.loading=false;
$scope.$apply();
});
};
vm.goBack=function(){
window.history.back();
};
vm.init();
}]);
})();