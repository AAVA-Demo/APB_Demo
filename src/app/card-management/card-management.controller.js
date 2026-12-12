(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','CreditCardService','UserProfileService','AuthenticationService',function($scope,CreditCardService,UserProfileService,AuthenticationService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function init(){
AuthenticationService.getToken();
UserProfileService.getUserProfile().then(function(profile){
var userId=profile.userId;
return CreditCardService.getAllUserCards(userId);
}).then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectedCard=cards[0];
}
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
init();
}]);
})();