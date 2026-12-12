(function(){
'use strict';
angular.module('app.cardManagement').controller('CardManagementController',['$scope','CardManagementService','UserProfileService',function($scope,CardManagementService,UserProfileService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
UserProfileService.getUserCards('user-123').then(function(cardIds){
return CardManagementService.getCardDetails(cardIds);
}).then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectedCard=cards[0];
}
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load card data';
vm.loading=false;
$scope.$apply();
});
};
vm.updateSelectedCard=function(card){
vm.selectedCard=card;
$scope.$apply();
};
vm.init();
}]);
})();