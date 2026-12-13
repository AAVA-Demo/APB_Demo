(function(){
'use strict';
angular.module('cardTrackingModule').controller('CardTrackingController',['$scope','CardManagementService','SpendAnalysisService',function($scope,CardManagementService,SpendAnalysisService){
const vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
CardManagementService.getUserCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
SpendAnalysisService.analyzeCardSpend(cardId).then(function(analysis){
vm.spendAnalysis=analysis;
},function(err){
vm.error='Failed to load spend analysis';
});
};
vm.loadCards();
}]);
})();