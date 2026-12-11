(function(){'use strict';angular.module('analytics').directive('categoryFilter',[function(){return{restrict:'A',scope:{filter:'=',onApply:'&'},template:'<div class="filter-panel">'+
'<div class="row">'+
'<div class="col-md-4">'+
'<label>Start Date:</label>'+
'<input type="date" class="form-control" ng-model="filter.startDate" ng-change="dateChanged()">'+
'</div>'+
'<div class="col-md-4">'+
'<label>End Date:</label>'+
'<input type="date" class="form-control" ng-model="filter.endDate" ng-change="dateChanged()">'+
'</div>'+
'<div class="col-md-4">'+
'<label>Categories:</label>'+
'<select class="form-control" ng-model="selectedCategories" multiple size="3">'+
'<option value="Food & Dining">Food & Dining</option>'+
'<option value="Fuel">Fuel</option>'+
'<option value="Shopping">Shopping</option>'+
'<option value="Travel">Travel</option>'+
'<option value="Entertainment">Entertainment</option>'+
'<option value="Utilities">Utilities</option>'+
'<option value="Healthcare">Healthcare</option>'+
'<option value="Education">Education</option>'+
'<option value="Miscellaneous">Miscellaneous</option>'+
'</select>'+
'<small class="text-muted">Hold Ctrl/Cmd to select multiple</small>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.selectedCategories=scope.filter.categories;scope.dateChanged=function(){scope.onApply()};scope.$watch('selectedCategories',function(newVal){if(newVal){scope.filter.categories=newVal;scope.onApply()}},true)}}}]);})();