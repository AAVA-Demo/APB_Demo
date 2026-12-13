(function(){
'use strict';
angular.module('creditCard.multiCard').controller('CardSelectionController',['$scope','$rootScope','CardSpendAnalysisService','AuthService',function($scope,$rootScope,CardSpendAnalysisService,AuthService){
var vm=this;
vm.selectedCardId=null;
vm.selectedCardAnalysis=null;
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
var userId=AuthService.getUserId();
CardSpendAnalysisService.getCardSpendAnalysis(cardId,userId).then(function(analysis){
vm.selectedCardAnalysis=analysis;
$rootScope.$broadcast('card:selected',{cardId:cardId,analysis:analysis});
$scope.$apply();
},function(error){
console.error('Failed to load card analysis',error);
});
};
$scope.$on('selectCard',function(event,cardId){
vm.selectCard(cardId);
});
}]);
})();