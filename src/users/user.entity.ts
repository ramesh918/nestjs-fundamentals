import { Report } from "src/reports/reports.entity";
import { Entity, Column, PrimaryGeneratedColumn, AfterInsert, AfterUpdate, AfterRemove,OneToMany } from "typeorm";
@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id: number ;

    @Column()
    email: string;

    @Column()
    password: string;

    @OneToMany(()=>Report,(report)=>report.user)
    reports: Report[]

    @AfterInsert()
    logAfterInsert()
    {
        console.log("A record is inserted with id "+this.id)
    }

    @AfterUpdate()
    logAfterUpdate()
    {
        console.log("A record is updateded with id "+this.id)
    }

    @AfterRemove()
    logAfterRemove()
    {
        console.log("A record is removed with id "+this.id)
    }
}