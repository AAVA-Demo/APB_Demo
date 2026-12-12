(function(){
'use strict';
angular.module('multiCardModule').controller('CardListController',['$scope','CardManagementService','$location',function($scope,CardManagementService,$location){var vm=this;vm.cards=[];vm.loading=true;vm.error=null;vm.loadCards=function(){vm.loading=true;CardManagementService.getAllCards().then(function(cards){vm.cards=cards;vm.loading=false;}).catch(function(error){vm.error='Failed to load cards. Please try again.';vm.loading=false;console.error(error);});};vm.selectCard=function(cardId){$location.path('/cards/'+cardId);};vm.loadCards();}]);
})();