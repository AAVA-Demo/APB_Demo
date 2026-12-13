(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','$state','CreditCardDataAPIService','UserProfileAPIService','CardCacheService','userCards',function($scope,$state,CreditCardDataAPIService,UserProfileAPIService,CardCacheService,userCards){
var vm=this;
vm.cards=userCards||[];
vm.selectedCard=null;
vm.isLoading=false;
vm.currentPage=1;
vm.pageSize=10;
vm.totalCards=vm.cards.length;
vm.selectCard=function(card){
vm.selectedCard=card;
$state.go('cardDetail',{cardId:card.cardId});
};
vm.loadMore=function(){
vm.isLoading=true;
UserProfileAPIService.getUserCardAssociations().then(function(assoc){
return CreditCardDataAPIService.getCardsByIds(assoc.cardIds,vm.currentPage+1,vm.pageSize);
}).then(function(moreCards){
vm.cards=vm.cards.concat(moreCards);
vm.currentPage++;
vm.isLoading=false;
});
};
}]);
})();