(function(){
'use strict';
angular.module('categoryAnalyticsModule').directive('categoryPieChart',[function(){
return{restrict:'E',scope:{data:'=',onSelect:'&'},template:'<canvas id="categoryPieChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.categorySpends){
var labels=newData.categorySpends.map(function(c){return c.category;});
var data=newData.categorySpends.map(function(c){return c.totalAmount;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=newData.categorySpends[index];
scope.onSelect({category:category});
scope.$apply();
}}}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();