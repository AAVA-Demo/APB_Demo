(function(){
'use strict';
angular.module('creditCardApp').controller('CardListController',['$scope','$location','CardService',function($scope,$location,CardService){
var vm=this;
vm.cards=[];
vm.isLoading=true;
vm.error=null;
vm.$onInit=function(){
loadCards();
};
function loadCards(){
vm.isLoading=true;
CardService.getUserCards().then(function(data){
vm.cards=data;
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.isLoading=false;
});
}
vm.selectCard=function(cardId){
CardService.selectCard(cardId);
$location.path('/cards/'+cardId);
};
}]);
})();