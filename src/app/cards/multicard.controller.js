(function(){
'use strict';
angular.module('creditCardApp').controller('MultiCardController',['$scope','$location','MultiCardService',function($scope,$location,MultiCardService){
var vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.isLoading=true;
vm.error=null;
vm.$onInit=function(){
loadCards();
};
function loadCards(){
vm.isLoading=true;
MultiCardService.getAllCards().then(function(data){
vm.cards=data;
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.isLoading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
MultiCardService.selectCard(cardId);
$location.path('/cards/'+cardId);
};
vm.isSelected=function(cardId){
return vm.selectedCardId===cardId;
};
}]);
})();