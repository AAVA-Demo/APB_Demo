(function(){'use strict';angular.module('cards').directive('cardFilter',[function(){return{restrict:'A',scope:{filterText:'=',sortBy:'='},template:'<div class="filter-panel">'+
'<div class="row">'+
'<div class="col-md-6">'+
'<label>Search:</label>'+
'<input type="text" class="form-control" ng-model="filterText" placeholder="Search by card name or number...">'+
'</div>'+
'<div class="col-md-6">'+
'<label>Sort By:</label>'+
'<select class="form-control" ng-model="sortBy">'+
'<option value="cardName">Card Name</option>'+
'<option value="creditLimit">Credit Limit</option>'+
'<option value="outstandingAmount">Outstanding Amount</option>'+
'<option value="availableCredit">Available Credit</option>'+
'</select>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){}}}]);})();