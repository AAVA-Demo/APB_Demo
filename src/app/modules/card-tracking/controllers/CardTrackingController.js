(function(){
'use strict';
angular.module('cardTrackingModule').controller('CardTrackingController',['$scope','CardManagementService','SpendAnalysisService',function($scope,CardManagementService,SpendAnalysisService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.init=function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
};
vm.selectCard=function(cardId){
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
SpendAnalysisService.analyzeCardSpend(cardId).then(function(analysis){
vm.spendAnalysis=analysis;
$scope.$apply();
}).catch(function(error){
console.error('Error analyzing spend:',error);
});
};
vm.init();
}]);
})();