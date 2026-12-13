(function(){
'use strict';
angular.module('cardManagement.module').controller('CardManagementController',['$scope','CardService',function($scope,CardService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.init=function(){
CardService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
window.location.href='#/cards/'+cardId;
};
vm.init();
}]);
})();