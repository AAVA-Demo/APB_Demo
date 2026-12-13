(function(){
'use strict';
angular.module('cardsModule').controller('CardListController',['$scope','CardManagementService',function($scope,CardManagementService){
var vm=this;
vm.cards=[];
vm.isLoading=true;
vm.errorMessage='';
vm.init=function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load credit cards. Please try again.';
vm.isLoading=false;
});
};
vm.init();
}]);
})();