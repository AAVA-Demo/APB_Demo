(function(){'use strict';angular.module('analytics.module').directive('categoryFilter',['$filter',function($filter){return{restrict:'E',scope:{categories:'=',selectedCategory:'=',onFilterChange:'&'},template:'<div class="filter-controls">'+
'<label>Filter by Category:</label>'+
'<select class="form-control" ng-model="selectedCategory" ng-change="applyFilter()">'+
'<option ng-repeat="cat in categories" value="{{cat}}">{{cat}}</option>'+
'</select>'+
'</div>',link:function(scope){scope.applyFilter=function(){scope.onFilterChange({category:scope.selectedCategory});};}};}
]);})();