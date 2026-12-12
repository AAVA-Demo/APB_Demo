(function(){'use strict';angular.module('ccTransactionModule').directive('cardFilter',['CardDataService',function(CardDataService){return{restrict:'E',scope:{onFilter:'&'},template:'<div class="form-group">'+
'<label>Filter by Card:</label>'+
'<select class="form-control" ng-model="selectedCard" ng-change="applyFilter()">'+
'<option value="">All Cards</option>'+
'<option ng-repeat="card in cards track by card.cardId" value="{{card.cardId}}">{{card.cardType}} {{card.cardNumber}}</option>'+
'</select>'+
'</div>',link:function(scope,element,attrs){scope.cards=[];scope.selectedCard='';CardDataService.getUserCards().then(function(data){scope.cards=data.cards;});scope.applyFilter=function(){scope.onFilter({cardId:scope.selectedCard||null});};}};}]);})();