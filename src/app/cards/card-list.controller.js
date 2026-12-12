(function(){
'use strict';
angular.module('creditCardApp').controller('CardListController',['CardManagementService','$location',function(CardManagementService,$location){
var vm=this;vm.cards=[];vm.loading=true;vm.error=null;vm.selectedCardId=null;
CardManagementService.getAllCards().then(function(cards){vm.cards=cards;vm.loading=false;}).catch(function(err){vm.error='Failed to load credit cards';vm.loading=false;});
vm.selectCard=function(cardId){vm.selectedCardId=cardId;CardManagementService.switchCard(cardId).then(function(){$location.path('/cards/'+cardId);});};
vm.retry=function(){vm.loading=true;vm.error=null;CardManagementService.getAllCards().then(function(cards){vm.cards=cards;vm.loading=false;}).catch(function(err){vm.error='Failed to load credit cards';vm.loading=false;});};
}]);
})();