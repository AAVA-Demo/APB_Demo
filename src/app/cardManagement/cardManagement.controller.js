(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CardManagementService','UserProfileService',function($scope,CardManagementService,UserProfileService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
UserProfileService.getCurrentUser().then(function(user){
CardManagementService.getUserCards(user.userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
});
});
vm.selectCard=function(card){
vm.selectedCard=card;
};
}]);
})();