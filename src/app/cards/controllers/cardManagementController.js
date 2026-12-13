(function(){
'use strict';
angular.module('creditCardApp.cards').controller('cardManagementController',['$scope','cardDisplayService','cardFilterService',function($scope,cardDisplayService,cardFilterService){
var vm=this;vm.cards=[];vm.filteredCards=[];vm.loading=true;vm.error=null;vm.filter={cardType:'',status:'',minBalance:null,maxBalance:null};function loadCards(){
vm.loading=true;vm.error=null;cardDisplayService.getAllCards().then(function(data){
vm.cards=data;vm.filteredCards=data;vm.loading=false;},function(error){
vm.error='Failed to load credit cards. Please try again.';vm.loading=false;});}
vm.applyFilter=function(){
vm.filteredCards=cardFilterService.filterCards(vm.cards,vm.filter);};vm.clearFilter=function(){
vm.filter={cardType:'',status:'',minBalance:null,maxBalance:null};vm.filteredCards=vm.cards;};loadCards();}]);
})();