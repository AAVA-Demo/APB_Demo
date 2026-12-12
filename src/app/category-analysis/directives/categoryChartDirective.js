(function(){
'use strict';
angular.module('creditCard.categoryAnalysis').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'=',onSelect:'&'},
template:'<canvas id="categoryChart" width="400" height="400"></canvas>',
link:function(scope,element,attrs){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalAmount;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{
type:'doughnut',
data:{
labels:labels,
datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#E7E9ED','#C9CBCF','#4BC0C0']}]
},
options:{
responsive:true,
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
scope.$apply(function(){
scope.onSelect({category:newData[index]});
});
}
}
}
});
},100);
}
});
}
};
}]);
})();