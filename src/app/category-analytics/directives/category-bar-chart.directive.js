(function(){
'use strict';
angular.module('categoryAnalyticsModule').directive('categoryBarChart',[function(){
return{restrict:'E',scope:{data:'=',onSelect:'&'},template:'<canvas id="categoryBarChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.categorySpends){
var labels=newData.categorySpends.map(function(c){return c.category;});
var data=newData.categorySpends.map(function(c){return c.totalAmount;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:'#36A2EB'}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]},onClick:function(evt,item){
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