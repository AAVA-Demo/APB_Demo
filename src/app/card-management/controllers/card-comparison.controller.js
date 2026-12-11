(function(){
'use strict';
angular.module('cardManagement')
.controller('CardComparisonController',['$scope','$location','CardManagementService','SpendAnalysisService','NotificationService',function($scope,$location,CardManagementService,SpendAnalysisService,NotificationService){
var vm=this;
vm.cards=[];
vm.spendData=[];
vm.loading=true;
vm.error=null;
var cardIds=$location.search().cardIds;
if(!cardIds){
vm.error='No cards selected for comparison';
vm.loading=false;
return;
}
var cardIdArray=cardIds.split(',');
vm.loading=true;
vm.error=null;
var cardPromises=cardIdArray.map(function(cardId){
return CardManagementService.getCardById(cardId);
});
Promise.all(cardPromises).then(function(cards){
vm.cards=cards;
return SpendAnalysisService.getCardSpendSummary(cardIdArray);
}).then(function(spendData){
vm.spendData=spendData;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load comparison data';
vm.loading=false;
NotificationService.showError(vm.error);
$scope.$apply();
});
}]);
})();